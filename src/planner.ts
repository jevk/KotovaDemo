namespace Kotova {
  const minuteMs = 60_000;
  const dayMs = 24 * 60 * minuteMs;
  const siteClock = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Helsinki", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });

  function siteMinute(instant: number) {
    const parts = Object.fromEntries(siteClock.formatToParts(instant).map(part => [part.type, part.value]));
    return `${parts.year.padStart(4, "0")}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
  }

  export function currentSiteDate() {
    return siteMinute(Date.now()).slice(0, 10);
  }

  function siteInstant(date: string, time: string) {
    const local = `${date}T${time}`;
    const wall = Date.parse(`${local}:00Z`);
    const offsetAt = (instant: number) => Date.parse(`${siteMinute(instant)}:00Z`) - instant;
    const first = wall - offsetAt(wall - dayMs);
    if (siteMinute(first) === local) return first;
    const second = wall - offsetAt(wall + dayMs);
    if (siteMinute(second) === local) return second;

    // At a spring clock change, use the first valid minute after the gap.
    let before = Math.min(first, second);
    let after = Math.max(first, second);
    while (after - before > minuteMs) {
      const middle = Math.floor((before + after) / (2 * minuteMs)) * minuteMs;
      if (siteMinute(middle) < local) before = middle;
      else after = middle;
    }
    return after;
  }

  export class Worker {
    constructor(
      public readonly id: string,
      public readonly name: string,
      public readonly initials: string,
      public readonly color = "mint",
    ) {}
  }

  interface SiteDetails {
    type: string;
    tasks: string;
  }

  export class Site {
    constructor(
      public readonly id: string,
      public readonly name: string,
      public readonly location: string,
      public readonly details: Readonly<Record<Locale, SiteDetails>>,
    ) {}
  }

  export class Shift {
    readonly startsAt: number;
    readonly endsAt: number;
    readonly worker: readonly Worker[];

    constructor(
      public readonly id: string,
      public readonly date: string,
      public readonly start: string,
      public readonly end: string,
      public readonly site: Site,
      worker: readonly Worker[] = [],
    ) {
      const parsedDate = new Date(`${date}T00:00:00Z`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsedDate.getTime()) ||
          parsedDate.toISOString().slice(0, 10) !== date ||
          ![start, end].every(time => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) ||
          start >= end) {
        throw new RangeError("A shift requires an ISO date and an increasing same-day time range.");
      }
      this.startsAt = siteInstant(date, start);
      this.endsAt = siteInstant(date, end);
      this.worker = [...new Map(worker.map(person => [person.id, person])).values()];
    }

    hasEnded(now = Date.now()) { return this.endsAt <= now; }

    overlaps(other: Shift) {
      return this.date === other.date && this.start < other.end && other.start < this.end;
    }

    withWorkers(worker: readonly Worker[]) {
      return new Shift(this.id, this.date, this.start, this.end, this.site, worker);
    }
  }

  type ScheduleResult =
    | { ok: true }
    | { ok: false; conflict?: Shift; worker?: Worker; reason?: "past" | "invalidTime" };

  export class Timetable {
    private readonly entries = new Map<string, Shift>();

    constructor(history: readonly Shift[] = []) {
      for (const shift of history) {
        if (!this.insertShift(shift).ok) throw new RangeError(`Invalid stored shift ${shift.id}`);
      }
    }

    get shifts(): Shift[] { return [...this.entries.values()]; }

    findShift(id: string) { return this.entries.get(id); }

    shiftsOn(date: string) {
      return this.shifts.filter(shift => shift.date === date)
        .sort((left, right) => left.start.localeCompare(right.start));
    }

    findConflict(shift: Shift, worker: Worker) {
      return this.shifts.find(other => other.id !== shift.id &&
        other.worker.some(person => person.id === worker.id) && shift.overlaps(other));
    }

    addShift(shift: Shift, now = Date.now()): ScheduleResult {
      if (shift.startsAt < now) return { ok: false, reason: "past" };
      if (shift.startsAt >= shift.endsAt) return { ok: false, reason: "invalidTime" };
      return this.insertShift(shift);
    }

    assignCleaners(shiftId: string, workers: readonly Worker[], now = Date.now()): ScheduleResult {
      const shift = this.findShift(shiftId);
      if (!shift) return { ok: false };
      if (shift.hasEnded(now)) return { ok: false, reason: "past" };
      return this.saveShift(shift.withWorkers(workers));
    }

    private insertShift(shift: Shift): ScheduleResult {
      if (this.entries.has(shift.id)) return { ok: false };
      return this.saveShift(shift);
    }

    private saveShift(shift: Shift): ScheduleResult {
      for (const worker of shift.worker) {
        const conflict = this.findConflict(shift, worker);
        if (conflict) return { ok: false, conflict, worker };
      }
      this.entries.set(shift.id, shift);
      return { ok: true };
    }
  }
}
