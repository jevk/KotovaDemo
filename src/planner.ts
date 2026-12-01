namespace Kotova {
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
    constructor(
      public readonly id: string,
      public readonly date: string,
      public readonly start: string,
      public readonly end: string,
      public readonly site: Site,
      public readonly worker: Worker | null = null,
    ) {
      const parsedDate = new Date(`${date}T00:00:00Z`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsedDate.getTime()) ||
          parsedDate.toISOString().slice(0, 10) !== date ||
          ![start, end].every(time => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) ||
          start >= end) {
        throw new RangeError("A shift requires an ISO date and an increasing same-day time range.");
      }
    }

    overlaps(other: Shift) {
      return this.date === other.date && this.start < other.end && other.start < this.end;
    }

    withWorker(worker: Worker | null) {
      return new Shift(this.id, this.date, this.start, this.end, this.site, worker);
    }
  }

  type ScheduleResult = { ok: true } | { ok: false; conflict?: Shift };

  export class Timetable {
    private readonly entries = new Map<string, Shift>();

    get shifts(): Shift[] { return [...this.entries.values()]; }

    findShift(id: string) { return this.entries.get(id); }

    shiftsOn(date: string) {
      return this.shifts.filter(shift => shift.date === date)
        .sort((left, right) => left.start.localeCompare(right.start));
    }

    findConflict(shift: Shift, worker: Worker) {
      return this.shifts.find(other => other.id !== shift.id &&
        other.worker?.id === worker.id && shift.overlaps(other));
    }

    addShift(shift: Shift): ScheduleResult {
      if (this.entries.has(shift.id)) return { ok: false };
      return this.saveShift(shift);
    }

    assignCleaner(shiftId: string, worker: Worker | null): ScheduleResult {
      const shift = this.findShift(shiftId);
      if (!shift) return { ok: false };
      return this.saveShift(shift.withWorker(worker));
    }

    private saveShift(shift: Shift): ScheduleResult {
      const conflict = shift.worker && this.findConflict(shift, shift.worker);
      if (conflict) return { ok: false, conflict };
      this.entries.set(shift.id, shift);
      return { ok: true };
    }
  }
}
