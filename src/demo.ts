namespace Kotova {
  export const demoFirstDay = "2026-12-07";
  const matti = new Worker("ava", "Matti Meikäläinen", "MM", "violet");
  const liisa = new Worker("mia", "Liisa Mallinen", "LM");
  const teppo = new Worker("noah", "Teppo Testaaja", "TT", "ochre");
  const demoWorkers: readonly Worker[] = [matti, liisa, teppo];

  const office = new Site("alder", "Koivulan toimistotalo", "Kastepilventie 12", {
    fi: { type: "Toimistosiivous", tasks: "Työpöydät, taukotila ja vastaanotto" },
    en: { type: "Office cleaning", tasks: "Desks, break room and reception" },
    sv: { type: "Kontorsstädning", tasks: "Skrivbord, pausrum och reception" },
  });
  const clinic = new Site("riverside", "Jokirannan klinikka", "Poutaniitynkuja 24", {
    fi: { type: "Klinikkasiivous", tasks: "Lattiat, WC-tilat ja kosketuspinnat" },
    en: { type: "Clinic cleaning", tasks: "Floors, washrooms and touchpoints" },
    sv: { type: "Klinikstädning", tasks: "Golv, toaletter och kontaktytor" },
  });
  const apartments = new Site("maple", "Vaahterapiha", "Sammalvalonkatu 8", {
    fi: { type: "Asuintalosiivous", tasks: "Aula, hissit ja porraskäytävät" },
    en: { type: "Residential cleaning", tasks: "Lobby, lifts and stairwells" },
    sv: { type: "Trappstädning", tasks: "Entré, hissar och trapphus" },
  });
  const studio = new Site("northline", "Pohjatuulen studio", "Revontulensillanpolku 51", {
    fi: { type: "Toimistosiivous", tasks: "Työtilat, keittiö ja roska-astiat" },
    en: { type: "Office cleaning", tasks: "Workspaces, kitchen and bins" },
    sv: { type: "Kontorsstädning", tasks: "Arbetsytor, kök och sopkärl" },
  });
  const demoSites: readonly Site[] = [office, clinic, apartments, studio];

  const demoShifts = [
    new Shift("mon-alder", demoFirstDay, "07:00", "09:00", office, [liisa]),
    new Shift("mon-riverside", demoFirstDay, "09:00", "11:30", clinic),
    new Shift("mon-maple", demoFirstDay, "10:00", "12:00", apartments, [matti]),
    new Shift("mon-northline", demoFirstDay, "13:00", "15:00", studio, [teppo]),
    new Shift("tue-alder", "2026-12-08", "07:00", "09:00", office, [liisa]),
    new Shift("tue-maple", "2026-12-08", "10:00", "12:00", apartments, [matti]),
    new Shift("wed-riverside", "2026-12-09", "09:00", "11:30", clinic, [teppo]),
    new Shift("wed-northline", "2026-12-09", "13:00", "15:00", studio),
    new Shift("thu-maple", "2026-12-10", "10:00", "12:00", apartments, [matti]),
    new Shift("fri-alder", "2026-12-11", "07:00", "09:00", office, [liisa]),
    new Shift("fri-riverside", "2026-12-11", "09:00", "11:30", clinic, [teppo]),
    new Shift("next-alder", "2026-12-14", "07:00", "09:00", office, [liisa]),
  ];

  export interface DemoState {
    workers: Worker[];
    sites: Site[];
    removedWorkerIds: string[];
    removedSiteIds: string[];
    timetable: Timetable;
  }

  function createDemoState(overrides?: unknown): DemoState {
    const saved = overrides && typeof overrides === "object" ? overrides as Record<string, unknown> : undefined;
    try {
      const workers = demoWorkers.map(({ id, name, initials, color }) => new Worker(id, name, initials, color));
      const sites = demoSites.map(({ id, name, location, details }) => new Site(id, name, location, details));
      const shifts = demoShifts.map(shift => {
        const workerId = saved?.[shift.id];
        const worker = workers.find(person => person.id === workerId);
        const assigned = workerId === null ? [] : worker ? [worker] : workers.filter(person =>
          shift.worker.some(original => original.id === person.id));
        const site = sites.find(item => item.id === shift.site.id)!;
        return new Shift(shift.id, shift.date, shift.start, shift.end, site, assigned);
      });
      return {
        workers, sites,
        removedWorkerIds: [],
        removedSiteIds: [],
        timetable: new Timetable(shifts),
      };
    } catch (error) {
      if (saved) return createDemoState();
      throw error;
    }
  }

  export function takeSnapshot(state: DemoState) {
    return {
      version: 2,
      workers: state.workers,
      sites: state.sites,
      removedWorkerIds: state.removedWorkerIds,
      removedSiteIds: state.removedSiteIds,
      shifts: state.timetable.shifts.map(({ id, date, start, end, site, worker }) => ({
        id, date, start, end, siteId: site.id, workerIds: worker.map(person => person.id),
      })),
    };
  }

  type Snapshot = ReturnType<typeof takeSnapshot>;
  type StoredShift = Omit<Snapshot["shifts"][number], "workerIds"> & { workerIds?: string[]; workerId?: string | null };
  type StoredSnapshot = Partial<Omit<Snapshot, "shifts">> & { shifts?: StoredShift[] };

  export function restoreDemoState(value?: unknown): DemoState {
    const saved = value as StoredSnapshot | undefined;
    if (!Array.isArray(saved?.workers) || !Array.isArray(saved.sites) || !Array.isArray(saved.shifts)) {
      return createDemoState(value);
    }

    try {
      // Older snapshots can still contain the original English sample records.
      const workers = saved.workers.map(record => {
        const { id, name, initials, color } = saved.version === 2 ? record : demoWorkers.find(item => item.id === record.id) ?? record;
        return new Worker(id, name, initials, color);
      });
      const sites = saved.sites.map(record => {
        const { id, name, location, details } = saved.version === 2 ? record : demoSites.find(item => item.id === record.id) ?? record;
        return new Site(id, name, location, details);
      });
      if (!workers.every(worker => [worker.id, worker.name, worker.initials, worker.color].every(value => typeof value === "string")) ||
          !sites.every(site => [site.id, site.name, site.location].every(value => typeof value === "string") &&
            (["fi", "en", "sv"] as const).every(locale => typeof site.details[locale]?.type === "string" &&
              typeof site.details[locale]?.tasks === "string")) ||
          new Set(workers.map(worker => worker.id)).size !== workers.length ||
          new Set(sites.map(site => site.id)).size !== sites.length) return createDemoState();
      const shifts: Shift[] = [];
      for (const { id, date, start, end, siteId, workerId, workerIds } of saved.shifts) {
        const site = sites.find(item => item.id === siteId);
        const ids = workerIds ?? (workerId === null ? [] : [workerId]);
        if (typeof id !== "string" || !site || !Array.isArray(ids)) return createDemoState();
        const assigned = ids.map(personId => workers.find(item => item.id === personId)).filter(person => person !== undefined);
        if (assigned.length !== ids.length) return createDemoState();
        shifts.push(new Shift(id, date, start, end, site, assigned));
      }
      return {
        workers, sites, timetable: new Timetable(shifts),
        removedWorkerIds: Array.isArray(saved.removedWorkerIds) ? saved.removedWorkerIds.filter(id => workers.some(person => person.id === id)) : [],
        removedSiteIds: Array.isArray(saved.removedSiteIds) ? saved.removedSiteIds.filter(id => sites.some(site => site.id === id)) : [],
      };
    } catch {
      return createDemoState();
    }
  }
}
