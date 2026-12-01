namespace Kotova {
  export const demoFirstDay = "2026-12-07";
  const ava = new Worker("ava", "Ava Stone", "AS", "violet");
  const mia = new Worker("mia", "Mia Vale", "MV");
  const noah = new Worker("noah", "Noah Reed", "NR", "ochre");
  const demoWorkers: readonly Worker[] = [ava, mia, noah];

  const alder = new Site("alder", "Alder House", "12 Alder Lane", {
    fi: { type: "Toimistosiivous", tasks: "Työpöydät, taukotila ja vastaanotto" },
    en: { type: "Office cleaning", tasks: "Desks, break room and reception" },
    sv: { type: "Kontorsstädning", tasks: "Skrivbord, pausrum och reception" },
  });
  const riverside = new Site("riverside", "Riverside Clinic", "24 Meadow Walk", {
    fi: { type: "Klinikkasiivous", tasks: "Lattiat, WC-tilat ja kosketuspinnat" },
    en: { type: "Clinic cleaning", tasks: "Floors, washrooms and touchpoints" },
    sv: { type: "Klinikstädning", tasks: "Golv, toaletter och kontaktytor" },
  });
  const maple = new Site("maple", "Maple Court", "8 Maple Mews", {
    fi: { type: "Asuintalosiivous", tasks: "Aula, hissit ja porraskäytävät" },
    en: { type: "Residential cleaning", tasks: "Lobby, lifts and stairwells" },
    sv: { type: "Trappstädning", tasks: "Entré, hissar och trapphus" },
  });
  const northline = new Site("northline", "Northline Studio", "51 Lantern Road", {
    fi: { type: "Toimistosiivous", tasks: "Työtilat, keittiö ja roska-astiat" },
    en: { type: "Office cleaning", tasks: "Workspaces, kitchen and bins" },
    sv: { type: "Kontorsstädning", tasks: "Arbetsytor, kök och sopkärl" },
  });
  const demoSites: readonly Site[] = [alder, riverside, maple, northline];

  const demoShifts = [
    new Shift("mon-alder", demoFirstDay, "07:00", "09:00", alder, mia),
    new Shift("mon-riverside", demoFirstDay, "09:00", "11:30", riverside),
    new Shift("mon-maple", demoFirstDay, "10:00", "12:00", maple, ava),
    new Shift("mon-northline", demoFirstDay, "13:00", "15:00", northline, noah),
    new Shift("tue-alder", "2026-12-08", "07:00", "09:00", alder, mia),
    new Shift("tue-maple", "2026-12-08", "10:00", "12:00", maple, ava),
    new Shift("wed-riverside", "2026-12-09", "09:00", "11:30", riverside, noah),
    new Shift("wed-northline", "2026-12-09", "13:00", "15:00", northline),
    new Shift("thu-maple", "2026-12-10", "10:00", "12:00", maple, ava),
    new Shift("fri-alder", "2026-12-11", "07:00", "09:00", alder, mia),
    new Shift("fri-riverside", "2026-12-11", "09:00", "11:30", riverside, noah),
    new Shift("next-alder", "2026-12-14", "07:00", "09:00", alder, mia),
  ];

  export interface DemoState {
    workers: Worker[];
    sites: Site[];
    timetable: Timetable;
  }

  function createDemoState(overrides?: unknown): DemoState {
    const saved = overrides && typeof overrides === "object" ? overrides as Record<string, unknown> : undefined;
    const timetable = new Timetable();
    for (const shift of demoShifts) {
      const workerId = saved?.[shift.id];
      const worker = workerId === null ? null : demoWorkers.find(person => person.id === workerId) ?? shift.worker;
      if (!timetable.addShift(shift.withWorker(worker)).ok) {
        if (saved) return createDemoState();
        throw new Error(`Invalid demo shift ${shift.id}`);
      }
    }
    return { workers: [...demoWorkers], sites: [...demoSites], timetable };
  }

  export function takeSnapshot(state: DemoState) {
    return {
      workers: state.workers,
      sites: state.sites,
      shifts: state.timetable.shifts.map(({ id, date, start, end, site, worker }) => ({
        id, date, start, end, siteId: site.id, workerId: worker?.id ?? null,
      })),
    };
  }

  export function restoreDemoState(value?: unknown): DemoState {
    const saved = value as Partial<ReturnType<typeof takeSnapshot>> | undefined;
    if (!Array.isArray(saved?.workers) || !Array.isArray(saved.sites) || !Array.isArray(saved.shifts)) {
      return createDemoState(value);
    }

    try {
      const workers = saved.workers.map(({ id, name, initials, color }) => new Worker(id, name, initials, color));
      const sites = saved.sites.map(({ id, name, location, details }) => new Site(id, name, location, details));
      if (!workers.every(worker => [worker.id, worker.name, worker.initials, worker.color].every(value => typeof value === "string")) ||
          !sites.every(site => [site.id, site.name, site.location].every(value => typeof value === "string") &&
            (["fi", "en", "sv"] as const).every(locale => typeof site.details[locale]?.type === "string" &&
              typeof site.details[locale]?.tasks === "string")) ||
          new Set(workers.map(worker => worker.id)).size !== workers.length ||
          new Set(sites.map(site => site.id)).size !== sites.length) return createDemoState();
      const timetable = new Timetable();
      for (const { id, date, start, end, siteId, workerId } of saved.shifts) {
        const site = sites.find(item => item.id === siteId);
        const worker = workers.find(item => item.id === workerId);
        if (typeof id !== "string" || !site || (workerId !== null && !worker)) return createDemoState();
        if (!timetable.addShift(new Shift(id, date, start, end, site, worker)).ok) return createDemoState();
      }
      return { workers, sites, timetable };
    } catch {
      return createDemoState();
    }
  }
}
