"use strict";
const finnish = {
    description: "Siivousvuorojen suunnittelun demo kuvitteellisilla tiedoilla.",
    skip: "Siirry vuorosuunnitteluun",
    workspaceNavigation: "Työtilan navigointi",
    home: "Kotovan etusivu",
    cleaningOperations: "Siivouspalvelut",
    workspace: "Työtila",
    plannerViews: "Vuoronäkymät",
    planner: "Vuorosuunnittelu",
    openShifts: "Avoimet vuorot",
    resetDemo: "Palauta demo",
    language: "Kieli",
    theme: "Teema",
    systemTheme: "Järjestelmä",
    lightTheme: "Vaalea",
    darkTheme: "Tumma",
    plannerDescription: "Tarkista päivän tilanne ja osoita siivoojat avoimiin vuoroihin.",
    weekNavigation: "Viikon valinta",
    week: "Viikko",
    previousWeek: "Edellinen viikko",
    nextWeek: "Seuraava viikko",
    dayOfWeek: "Viikonpäivän valinta",
    dailyCoverage: "Päivän vuorotilanne",
    totalShifts: "Vuoroja yhteensä",
    assigned: "Miehitetty",
    filterShifts: "Suodata vuoroja",
    all: "Kaikki",
    openFilter: "Avoimet",
    time: "Aika",
    site: "Kohde",
    cleaner: "Siivooja",
    status: "Tila",
    shiftDetails: "Vuoron tiedot",
    resetTitle: "Palautetaanko demo?",
    resetDescription: "Tekemäsi muutokset poistetaan ja kuvitteellinen vuorolista palautetaan.",
    cancel: "Peruuta",
    resetDone: "Kuvitteellinen vuorolista palautettiin.",
    open: "Avoin",
    unassigned: "Ei siivoojaa",
    management: "Hallinta",
    managementDescription: "Lisää siivoojia ja kohteita vuorosuunnittelua varten.",
    workers: "Siivoojat",
    sites: "Kohteet",
    newWorker: "Uusi siivooja",
    newSite: "Uusi kohde",
    editWorker: "Muokkaa siivoojaa",
    editSite: "Muokkaa kohdetta",
    saveChanges: "Tallenna muutokset",
    deleteEntry: "Poista",
    deleteConfirm: "Poistetaanko tietue käytöstä? Aiemmin luodut vuorot säilyvät.",
    recordUpdated: "Muutokset tallennettiin.",
    recordDeleted: "Tietue poistettiin.",
    recordMissing: "Tietue on jo poistettu.",
    recordUpdateFailed: "Tietuetta ei voitu päivittää.",
    noWorkers: "Ei siivoojia",
    noSites: "Ei kohteita",
    newShift: "Uusi vuoro",
    workerName: "Siivoojan nimi",
    siteName: "Kohteen nimi",
    workType: "Siivoustyyppi",
    startTime: "Alkaa",
    endTime: "Päättyy",
    searchSites: "Etsi kohteita",
    searchCleaners: "Etsi siivoojaa",
    noMatches: "Ei hakutuloksia",
    chooseMatch: "Valitse vaihtoehto hakutuloksista.",
    saveWorker: "Lisää siivooja",
    saveSite: "Lisää kohde",
    saveShift: "Luo vuoro",
    completeFields: "Täytä kaikki kentät.",
    invalidTime: "Valitse kelvollinen päivä ja päättymisaika, joka on alkamisajan jälkeen.",
    pastStart: "Vuoroja ei voi luoda menneisyyteen.",
    shiftLocked: "Vuoro on päättynyt. Siivoojien valinnat on lukittu.",
    invalidSelection: "Valitse kohde ja siivooja uudelleen tai jätä vuoro avoimeksi.",
    adjustShift: "Vaihda siivoojaa tai aikaa, tai jätä vuoro avoimeksi.",
    workerCreated: "Siivooja lisättiin.",
    siteCreated: "Kohde lisättiin.",
    shiftCreated: "Vuoro luotiin.",
    noShifts: "Päivälle ei ole vuoroja",
    noShiftsHelp: "Valitse toinen päivä tai viikko.",
    noOpen: "Ei avoimia vuoroja",
    noOpenHelp: "Kaikille päivän vuoroille on valittu siivooja.",
    selectShift: "Valitse vuoro nähdäksesi sen tiedot.",
    date: "Päivä",
    address: "Osoite",
    tasks: "Työtehtävät",
    assignCleaner: "Osoita siivoojat",
    reassignCleaner: "Muokkaa siivoojia",
    chooseCleaner: "Valitse yksi tai useampi siivooja vuoroon.",
    current: "Nykyinen",
    available: "Vapaa",
    busy: "Varattu",
    confirmAssignment: "Vahvista valinta",
    conflictTitle: "Päällekkäinen vuoro",
    adjustCrew: "Poista varatut siivoojat valinnasta.",
    updateFailed: "Vuoroa ei voitu päivittää.",
    memoryOnly: "Selain ei salli tallennusta. Muutos säilyy, kunnes lataat sivun uudelleen.",
    count: (count) => `${count} vuoroa`,
    dayStatus: (count, open) => `${count} vuoroa, joista ${open} avoinna`,
    conflict: (name, site, time) => `Siivoojalla ${name} on jo vuoro kohteessa ${site} klo ${time}.`,
    selectedCount: (count) => `${count} valittu`,
    saved: (names, site, count) => `${count === 1 ? "Siivooja" : "Siivoojat"} ${names} osoitettiin kohteeseen ${site}.`,
    reopened: (site) => `Kohteen ${site} vuoro on taas avoin.`,
};
const english = {
    description: "A fictional cleaning shift planner demo.",
    skip: "Skip to planner",
    workspaceNavigation: "Workspace navigation",
    home: "Kotova home",
    cleaningOperations: "Cleaning operations",
    workspace: "Workspace",
    plannerViews: "Planner views",
    planner: "Shift planner",
    openShifts: "Open shifts",
    resetDemo: "Reset demo",
    language: "Language",
    theme: "Theme",
    systemTheme: "System",
    lightTheme: "Light",
    darkTheme: "Dark",
    plannerDescription: "Plan daily coverage and assign cleaners to open shifts.",
    weekNavigation: "Week navigation",
    week: "Week",
    previousWeek: "Previous week",
    nextWeek: "Next week",
    dayOfWeek: "Select a day of the week",
    dailyCoverage: "Daily coverage",
    totalShifts: "Total shifts",
    assigned: "Assigned",
    filterShifts: "Filter shifts",
    all: "All",
    openFilter: "Open",
    time: "Time",
    site: "Site",
    cleaner: "Cleaner",
    status: "Status",
    shiftDetails: "Shift details",
    resetTitle: "Reset the demo?",
    resetDescription: "This removes your changes and restores the fictional demo records.",
    cancel: "Cancel",
    resetDone: "The fictional schedule was restored.",
    open: "Open",
    unassigned: "Unassigned",
    management: "Management",
    managementDescription: "Add cleaners and sites to use when planning shifts.",
    workers: "Cleaners",
    sites: "Sites",
    newWorker: "New cleaner",
    newSite: "New site",
    editWorker: "Edit cleaner",
    editSite: "Edit site",
    saveChanges: "Save changes",
    deleteEntry: "Delete",
    deleteConfirm: "Delete this entry? Existing shifts will be kept.",
    recordUpdated: "Changes saved.",
    recordDeleted: "Entry deleted.",
    recordMissing: "This entry has already been deleted.",
    recordUpdateFailed: "The entry could not be updated.",
    noWorkers: "No cleaners",
    noSites: "No sites",
    newShift: "New shift",
    workerName: "Cleaner name",
    siteName: "Site name",
    workType: "Cleaning type",
    startTime: "Starts",
    endTime: "Ends",
    searchSites: "Search sites",
    searchCleaners: "Search cleaners",
    noMatches: "No matches",
    chooseMatch: "Select an option from the search results.",
    saveWorker: "Add cleaner",
    saveSite: "Add site",
    saveShift: "Create shift",
    completeFields: "Fill in all fields.",
    invalidTime: "Choose a valid date and an end time after the start time.",
    pastStart: "Shifts cannot be created in the past.",
    shiftLocked: "This shift has ended. Its assignment is locked.",
    invalidSelection: "Select the site and cleaner again, or leave the shift open.",
    adjustShift: "Choose a different cleaner or time, or leave the shift open.",
    workerCreated: "Cleaner added.",
    siteCreated: "Site added.",
    shiftCreated: "Shift created.",
    noShifts: "No shifts scheduled",
    noShiftsHelp: "Choose another day or week.",
    noOpen: "No open shifts",
    noOpenHelp: "Every shift for this day has a cleaner.",
    selectShift: "Select a shift to see its details.",
    date: "Date",
    address: "Address",
    tasks: "Tasks",
    assignCleaner: "Assign cleaners",
    reassignCleaner: "Change cleaners",
    chooseCleaner: "Choose one or more cleaners for this shift.",
    current: "Current",
    available: "Available",
    busy: "Booked",
    confirmAssignment: "Confirm assignment",
    conflictTitle: "Overlapping shift",
    adjustCrew: "Deselect the booked cleaners to continue.",
    updateFailed: "The shift could not be updated.",
    memoryOnly: "Browser storage is unavailable. The change lasts until you reload.",
    count: count => `${count} ${count === 1 ? "shift" : "shifts"}`,
    dayStatus: (count, open) => `${count} ${count === 1 ? "shift" : "shifts"}, ${open} open`,
    conflict: (name, site, time) => `${name} is already assigned to ${site}, ${time}.`,
    selectedCount: count => `${count} selected`,
    saved: (names, site, count) => `${names} ${count === 1 ? "was" : "were"} assigned to ${site}.`,
    reopened: site => `The shift at ${site} is open again.`,
};
const swedish = {
    description: "En demo för planering av städpass med fiktiva uppgifter.",
    skip: "Gå till schemat",
    workspaceNavigation: "Navigering i arbetsytan",
    home: "Kotovas startsida",
    cleaningOperations: "Städtjänster",
    workspace: "Arbetsyta",
    plannerViews: "Schemavyer",
    planner: "Schemaplanering",
    openShifts: "Lediga pass",
    resetDemo: "Återställ demo",
    language: "Språk",
    theme: "Tema",
    systemTheme: "System",
    lightTheme: "Ljust",
    darkTheme: "Mörkt",
    plannerDescription: "Se dagens bemanning och tilldela städare till lediga pass.",
    weekNavigation: "Välj vecka",
    week: "Vecka",
    previousWeek: "Föregående vecka",
    nextWeek: "Nästa vecka",
    dayOfWeek: "Välj veckodag",
    dailyCoverage: "Dagens bemanning",
    totalShifts: "Totalt antal pass",
    assigned: "Bemannat",
    filterShifts: "Filtrera pass",
    all: "Alla",
    openFilter: "Lediga",
    time: "Tid",
    site: "Objekt",
    cleaner: "Städare",
    status: "Status",
    shiftDetails: "Passinformation",
    resetTitle: "Återställa demon?",
    resetDescription: "Dina ändringar rensas och det fiktiva schemat återställs.",
    cancel: "Avbryt",
    resetDone: "Det fiktiva schemat återställdes.",
    open: "Ledigt",
    unassigned: "Ingen städare",
    management: "Administration",
    managementDescription: "Lägg till städare och objekt att använda vid schemaplanering.",
    workers: "Städare",
    sites: "Objekt",
    newWorker: "Ny städare",
    newSite: "Nytt objekt",
    editWorker: "Redigera städare",
    editSite: "Redigera objekt",
    saveChanges: "Spara ändringar",
    deleteEntry: "Ta bort",
    deleteConfirm: "Ta bort den här posten? Befintliga pass sparas.",
    recordUpdated: "Ändringarna sparades.",
    recordDeleted: "Posten togs bort.",
    recordMissing: "Posten har redan tagits bort.",
    recordUpdateFailed: "Posten kunde inte uppdateras.",
    noWorkers: "Inga städare",
    noSites: "Inga objekt",
    newShift: "Nytt pass",
    workerName: "Städarens namn",
    siteName: "Objektets namn",
    workType: "Typ av städning",
    startTime: "Börjar",
    endTime: "Slutar",
    searchSites: "Sök objekt",
    searchCleaners: "Sök städare",
    noMatches: "Inga träffar",
    chooseMatch: "Välj ett alternativ i sökresultaten.",
    saveWorker: "Lägg till städare",
    saveSite: "Lägg till objekt",
    saveShift: "Skapa pass",
    completeFields: "Fyll i alla fält.",
    invalidTime: "Välj ett giltigt datum och en sluttid efter starttiden.",
    pastStart: "Pass kan inte skapas med en starttid som har passerat.",
    shiftLocked: "Passet har avslutats. Tilldelningen är låst.",
    invalidSelection: "Välj objekt och städare igen eller lämna passet ledigt.",
    adjustShift: "Välj en annan städare eller tid, eller lämna passet ledigt.",
    workerCreated: "Städaren lades till.",
    siteCreated: "Objektet lades till.",
    shiftCreated: "Passet skapades.",
    noShifts: "Inga schemalagda pass",
    noShiftsHelp: "Välj en annan dag eller vecka.",
    noOpen: "Inga lediga pass",
    noOpenHelp: "Alla pass för dagen har en städare.",
    selectShift: "Välj ett pass för att se detaljerna.",
    date: "Datum",
    address: "Adress",
    tasks: "Arbetsuppgifter",
    assignCleaner: "Tilldela städare",
    reassignCleaner: "Ändra städare",
    chooseCleaner: "Välj en eller flera städare för passet.",
    current: "Tilldelad",
    available: "Tillgänglig",
    busy: "Bokad",
    confirmAssignment: "Bekräfta tilldelning",
    conflictTitle: "Överlappande pass",
    adjustCrew: "Avmarkera de bokade städarna för att fortsätta.",
    updateFailed: "Passet kunde inte uppdateras.",
    memoryOnly: "Webbläsaren kan inte spara. Ändringen gäller tills du laddar om sidan.",
    count: count => `${count} pass`,
    dayStatus: (count, open) => `${count} pass, varav ${open} lediga`,
    conflict: (name, site, time) => `${name} har redan ett pass på ${site} kl. ${time}.`,
    selectedCount: count => `${count} valda`,
    saved: (names, site) => `${names} tilldelades passet på ${site}.`,
    reopened: site => `Passet på ${site} är ledigt igen.`,
};
const kotovaLocales = { fi: finnish, en: english, sv: swedish };
var Kotova;
(function (Kotova) {
    const minuteMs = 60_000;
    const dayMs = 24 * 60 * minuteMs;
    const siteClock = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Helsinki", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    });
    function siteMinute(instant) {
        const parts = Object.fromEntries(siteClock.formatToParts(instant).map(part => [part.type, part.value]));
        return `${parts.year.padStart(4, "0")}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
    }
    function currentSiteDate() {
        return siteMinute(Date.now()).slice(0, 10);
    }
    Kotova.currentSiteDate = currentSiteDate;
    function siteInstant(date, time) {
        const local = `${date}T${time}`;
        const wall = Date.parse(`${local}:00Z`);
        const offsetAt = (instant) => Date.parse(`${siteMinute(instant)}:00Z`) - instant;
        const first = wall - offsetAt(wall - dayMs);
        if (siteMinute(first) === local)
            return first;
        const second = wall - offsetAt(wall + dayMs);
        if (siteMinute(second) === local)
            return second;
        // At a spring clock change, use the first valid minute after the gap.
        let before = Math.min(first, second);
        let after = Math.max(first, second);
        while (after - before > minuteMs) {
            const middle = Math.floor((before + after) / (2 * minuteMs)) * minuteMs;
            if (siteMinute(middle) < local)
                before = middle;
            else
                after = middle;
        }
        return after;
    }
    class Worker {
        id;
        name;
        initials;
        color;
        constructor(id, name, initials, color = "mint") {
            this.id = id;
            this.name = name;
            this.initials = initials;
            this.color = color;
        }
    }
    Kotova.Worker = Worker;
    class Site {
        id;
        name;
        location;
        details;
        constructor(id, name, location, details) {
            this.id = id;
            this.name = name;
            this.location = location;
            this.details = details;
        }
    }
    Kotova.Site = Site;
    class Shift {
        id;
        date;
        start;
        end;
        site;
        startsAt;
        endsAt;
        worker;
        constructor(id, date, start, end, site, worker = []) {
            this.id = id;
            this.date = date;
            this.start = start;
            this.end = end;
            this.site = site;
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
        overlaps(other) {
            return this.date === other.date && this.start < other.end && other.start < this.end;
        }
        withWorkers(worker) {
            return new Shift(this.id, this.date, this.start, this.end, this.site, worker);
        }
    }
    Kotova.Shift = Shift;
    class Timetable {
        entries = new Map();
        constructor(history = []) {
            for (const shift of history) {
                if (!this.insertShift(shift).ok)
                    throw new RangeError(`Invalid stored shift ${shift.id}`);
            }
        }
        get shifts() { return [...this.entries.values()]; }
        findShift(id) { return this.entries.get(id); }
        shiftsOn(date) {
            return this.shifts.filter(shift => shift.date === date)
                .sort((left, right) => left.start.localeCompare(right.start));
        }
        findConflict(shift, worker) {
            return this.shifts.find(other => other.id !== shift.id &&
                other.worker.some(person => person.id === worker.id) && shift.overlaps(other));
        }
        addShift(shift, now = Date.now()) {
            if (shift.startsAt < now)
                return { ok: false, reason: "past" };
            if (shift.startsAt >= shift.endsAt)
                return { ok: false, reason: "invalidTime" };
            return this.insertShift(shift);
        }
        assignCleaners(shiftId, workers, now = Date.now()) {
            const shift = this.findShift(shiftId);
            if (!shift)
                return { ok: false };
            if (shift.hasEnded(now))
                return { ok: false, reason: "past" };
            return this.saveShift(shift.withWorkers(workers));
        }
        insertShift(shift) {
            if (this.entries.has(shift.id))
                return { ok: false };
            return this.saveShift(shift);
        }
        saveShift(shift) {
            for (const worker of shift.worker) {
                const conflict = this.findConflict(shift, worker);
                if (conflict)
                    return { ok: false, conflict, worker };
            }
            this.entries.set(shift.id, shift);
            return { ok: true };
        }
    }
    Kotova.Timetable = Timetable;
})(Kotova || (Kotova = {}));
var Kotova;
(function (Kotova) {
    Kotova.demoFirstDay = "2026-12-07";
    const matti = new Kotova.Worker("ava", "Matti Meikäläinen", "MM", "violet");
    const liisa = new Kotova.Worker("mia", "Liisa Mallinen", "LM");
    const teppo = new Kotova.Worker("noah", "Teppo Testaaja", "TT", "ochre");
    const demoWorkers = [matti, liisa, teppo];
    const office = new Kotova.Site("alder", "Koivulan toimistotalo", "Kastepilventie 12", {
        fi: { type: "Toimistosiivous", tasks: "Työpöydät, taukotila ja vastaanotto" },
        en: { type: "Office cleaning", tasks: "Desks, break room and reception" },
        sv: { type: "Kontorsstädning", tasks: "Skrivbord, pausrum och reception" },
    });
    const clinic = new Kotova.Site("riverside", "Jokirannan klinikka", "Poutaniitynkuja 24", {
        fi: { type: "Klinikkasiivous", tasks: "Lattiat, WC-tilat ja kosketuspinnat" },
        en: { type: "Clinic cleaning", tasks: "Floors, washrooms and touchpoints" },
        sv: { type: "Klinikstädning", tasks: "Golv, toaletter och kontaktytor" },
    });
    const apartments = new Kotova.Site("maple", "Vaahterapiha", "Sammalvalonkatu 8", {
        fi: { type: "Asuintalosiivous", tasks: "Aula, hissit ja porraskäytävät" },
        en: { type: "Residential cleaning", tasks: "Lobby, lifts and stairwells" },
        sv: { type: "Trappstädning", tasks: "Entré, hissar och trapphus" },
    });
    const studio = new Kotova.Site("northline", "Pohjatuulen studio", "Revontulensillanpolku 51", {
        fi: { type: "Toimistosiivous", tasks: "Työtilat, keittiö ja roska-astiat" },
        en: { type: "Office cleaning", tasks: "Workspaces, kitchen and bins" },
        sv: { type: "Kontorsstädning", tasks: "Arbetsytor, kök och sopkärl" },
    });
    const demoSites = [office, clinic, apartments, studio];
    const demoShifts = [
        new Kotova.Shift("mon-alder", Kotova.demoFirstDay, "07:00", "09:00", office, [liisa]),
        new Kotova.Shift("mon-riverside", Kotova.demoFirstDay, "09:00", "11:30", clinic),
        new Kotova.Shift("mon-maple", Kotova.demoFirstDay, "10:00", "12:00", apartments, [matti]),
        new Kotova.Shift("mon-northline", Kotova.demoFirstDay, "13:00", "15:00", studio, [teppo]),
        new Kotova.Shift("tue-alder", "2026-12-08", "07:00", "09:00", office, [liisa]),
        new Kotova.Shift("tue-maple", "2026-12-08", "10:00", "12:00", apartments, [matti]),
        new Kotova.Shift("wed-riverside", "2026-12-09", "09:00", "11:30", clinic, [teppo]),
        new Kotova.Shift("wed-northline", "2026-12-09", "13:00", "15:00", studio),
        new Kotova.Shift("thu-maple", "2026-12-10", "10:00", "12:00", apartments, [matti]),
        new Kotova.Shift("fri-alder", "2026-12-11", "07:00", "09:00", office, [liisa]),
        new Kotova.Shift("fri-riverside", "2026-12-11", "09:00", "11:30", clinic, [teppo]),
        new Kotova.Shift("next-alder", "2026-12-14", "07:00", "09:00", office, [liisa]),
    ];
    function createDemoState(overrides) {
        const saved = overrides && typeof overrides === "object" ? overrides : undefined;
        try {
            const workers = demoWorkers.map(({ id, name, initials, color }) => new Kotova.Worker(id, name, initials, color));
            const sites = demoSites.map(({ id, name, location, details }) => new Kotova.Site(id, name, location, details));
            const shifts = demoShifts.map(shift => {
                const workerId = saved?.[shift.id];
                const worker = workers.find(person => person.id === workerId);
                const assigned = workerId === null ? [] : worker ? [worker] : workers.filter(person => shift.worker.some(original => original.id === person.id));
                const site = sites.find(item => item.id === shift.site.id);
                return new Kotova.Shift(shift.id, shift.date, shift.start, shift.end, site, assigned);
            });
            return {
                workers, sites,
                removedWorkerIds: [],
                removedSiteIds: [],
                timetable: new Kotova.Timetable(shifts),
            };
        }
        catch (error) {
            if (saved)
                return createDemoState();
            throw error;
        }
    }
    function takeSnapshot(state) {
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
    Kotova.takeSnapshot = takeSnapshot;
    function restoreDemoState(value) {
        const saved = value;
        if (!Array.isArray(saved?.workers) || !Array.isArray(saved.sites) || !Array.isArray(saved.shifts)) {
            return createDemoState(value);
        }
        try {
            // Older snapshots can still contain the original English sample records.
            const workers = saved.workers.map(record => {
                const { id, name, initials, color } = saved.version === 2 ? record : demoWorkers.find(item => item.id === record.id) ?? record;
                return new Kotova.Worker(id, name, initials, color);
            });
            const sites = saved.sites.map(record => {
                const { id, name, location, details } = saved.version === 2 ? record : demoSites.find(item => item.id === record.id) ?? record;
                return new Kotova.Site(id, name, location, details);
            });
            if (!workers.every(worker => [worker.id, worker.name, worker.initials, worker.color].every(value => typeof value === "string")) ||
                !sites.every(site => [site.id, site.name, site.location].every(value => typeof value === "string") &&
                    ["fi", "en", "sv"].every(locale => typeof site.details[locale]?.type === "string" &&
                        typeof site.details[locale]?.tasks === "string")) ||
                new Set(workers.map(worker => worker.id)).size !== workers.length ||
                new Set(sites.map(site => site.id)).size !== sites.length)
                return createDemoState();
            const shifts = [];
            for (const { id, date, start, end, siteId, workerId, workerIds } of saved.shifts) {
                const site = sites.find(item => item.id === siteId);
                const ids = workerIds ?? (workerId === null ? [] : [workerId]);
                if (typeof id !== "string" || !site || !Array.isArray(ids))
                    return createDemoState();
                const assigned = ids.map(personId => workers.find(item => item.id === personId)).filter(person => person !== undefined);
                if (assigned.length !== ids.length)
                    return createDemoState();
                shifts.push(new Kotova.Shift(id, date, start, end, site, assigned));
            }
            return {
                workers, sites, timetable: new Kotova.Timetable(shifts),
                removedWorkerIds: Array.isArray(saved.removedWorkerIds) ? saved.removedWorkerIds.filter(id => workers.some(person => person.id === id)) : [],
                removedSiteIds: Array.isArray(saved.removedSiteIds) ? saved.removedSiteIds.filter(id => sites.some(site => site.id === id)) : [],
            };
        }
        catch {
            return createDemoState();
        }
    }
    Kotova.restoreDemoState = restoreDemoState;
})(Kotova || (Kotova = {}));
var Kotova;
(function (Kotova) {
    function normalizeSearch(text, locale) {
        return text.trim().toLocaleLowerCase(locale).normalize("NFD").replace(/\p{M}/gu, "");
    }
    Kotova.normalizeSearch = normalizeSearch;
    function containsInOrder(text, query) {
        let position = 0;
        for (const character of query.replace(/\s/g, "")) {
            const index = text.indexOf(character, position);
            if (index === -1)
                return false;
            position = index + character.length;
        }
        return true;
    }
    Kotova.containsInOrder = containsInOrder;
    function attachSearchPicker(field, choices, labels) {
        const input = field.querySelector('[role="combobox"]');
        const value = field.querySelector('input[type="hidden"]');
        const list = field.querySelector('[role="listbox"]');
        const empty = field.querySelector('[role="status"]');
        const normalize = (text) => normalizeSearch(text, labels.locale);
        const searchable = choices.map(choice => ({ choice, text: normalize(`${choice.name} ${choice.location ?? ""}`) }));
        let selected = choices.find(choice => choice.id === value.value);
        let matches = [];
        let active = -1;
        function close() {
            list.hidden = true;
            empty.hidden = true;
            input.setAttribute("aria-expanded", "false");
            input.removeAttribute("aria-activedescendant");
            input.placeholder = selected?.id === "" && !input.value ? selected.name : labels.placeholder;
        }
        function choose(choice) {
            selected = choice;
            input.value = choice?.id ? choice.name : "";
            value.value = choice?.id ?? "";
            input.setCustomValidity("");
            input.removeAttribute("aria-invalid");
            close();
        }
        function setActive(index) {
            active = index;
            const activeOption = list.children[index];
            Array.from(list.children).forEach((option, position) => {
                option.setAttribute("aria-selected", String(index === -1
                    ? matches[position] === selected && value.value === selected?.id
                    : position === index));
            });
            if (activeOption) {
                input.setAttribute("aria-activedescendant", activeOption.id);
                activeOption.scrollIntoView({ block: "nearest" });
            }
            else {
                input.removeAttribute("aria-activedescendant");
            }
        }
        function open() {
            const looking = selected?.id === value.value && selected.name === input.value ? "" : normalize(input.value);
            matches = searchable.filter(item => containsInOrder(item.text, looking)).map(item => item.choice);
            list.replaceChildren(...matches.map((choice, index) => {
                const option = document.createElement("li");
                option.id = `${list.id}-${index}`;
                option.role = "option";
                option.dataset.index = String(index);
                const name = document.createElement("span");
                name.textContent = choice.name;
                option.append(name);
                if (choice.location) {
                    const description = document.createElement("small");
                    description.textContent = choice.location;
                    option.append(description);
                }
                return option;
            }));
            input.placeholder = labels.placeholder;
            input.setAttribute("aria-expanded", "true");
            list.hidden = false;
            empty.hidden = matches.length > 0;
            setActive(-1);
        }
        function openForSearch() {
            if (!list.hidden)
                return;
            if (input.value === selected?.name)
                input.select();
            open();
        }
        input.addEventListener("focus", openForSearch);
        input.addEventListener("click", openForSearch);
        input.addEventListener("input", () => {
            value.value = "";
            input.setCustomValidity(input.value ? labels.chooseMatch : "");
            input.removeAttribute("aria-invalid");
            open();
        });
        input.addEventListener("invalid", () => input.setAttribute("aria-invalid", "true"));
        input.addEventListener("blur", () => {
            if (list.hidden)
                return;
            if (!input.value.trim()) {
                choose(choices.find(choice => choice.id === ""));
                return;
            }
            if (value.value) {
                close();
                return;
            }
            const query = normalize(input.value);
            const exact = matches.filter(choice => normalize(choice.name) === query);
            if (exact.length === 1)
                choose(exact[0]);
            else
                close();
        });
        input.addEventListener("keydown", event => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                if (list.hidden)
                    open();
                if (!matches.length)
                    return;
                const next = event.key === "ArrowDown" ? active + 1 : (active < 0 ? matches.length - 1 : active - 1);
                setActive(Math.min(matches.length - 1, Math.max(0, next)));
            }
            else if (event.key === "Enter" && !list.hidden) {
                event.preventDefault();
                const choice = matches[active] ?? (matches.length === 1 ? matches[0] : undefined);
                if (choice)
                    choose(choice);
            }
            else if (event.key === "Escape" && !list.hidden) {
                event.preventDefault();
                event.stopPropagation();
                choose(selected);
            }
        });
        list.addEventListener("mousedown", event => event.preventDefault());
        list.addEventListener("click", event => {
            const option = event.target.closest('[role="option"]');
            if (option)
                choose(matches[Number(option.dataset.index)]);
        });
        close();
    }
    Kotova.attachSearchPicker = attachSearchPicker;
})(Kotova || (Kotova = {}));
(() => {
    const { demoFirstDay: firstDay, restoreDemoState, takeSnapshot, Worker, Site, Shift, currentSiteDate, attachSearchPicker, normalizeSearch, containsInOrder } = Kotova;
    const assignmentsKey = "kotova-demo-assignments-v1";
    const languageKey = "kotova-demo-language-v1";
    const themeKey = "kotova-demo-theme-v1";
    const demoShiftId = "mon-riverside";
    const nameOrder = new Intl.Collator("fi", { sensitivity: "base" });
    function element(id) {
        return document.getElementById(id);
    }
    const language = element("language");
    const theme = element("theme");
    const days = element("week-days");
    const list = element("shift-list");
    const details = element("shift-details");
    const dialog = element("reset-dialog");
    const createDialog = element("create-dialog");
    const createForm = element("create-form");
    const notice = element("notice");
    const announcement = element("announcement");
    let storageAvailable = true;
    let state = restoreDemoState();
    let locale = "fi";
    let day = firstDay;
    let week = firstDay;
    let page = "planner";
    let filter = "all";
    let selectedShiftId = demoShiftId;
    let selectedWorkerIds;
    let assignmentQuery = "";
    let noticeTimer;
    let shiftEndTimer;
    let createKind = "shift";
    let editingId;
    try {
        const savedLocale = localStorage.getItem(languageKey);
        if (savedLocale === "en" || savedLocale === "sv")
            locale = savedLocale;
    }
    catch {
        storageAvailable = false;
    }
    function reloadState() {
        if (!storageAvailable)
            return;
        try {
            const saved = localStorage.getItem(assignmentsKey);
            state = restoreDemoState(saved ? JSON.parse(saved) : undefined);
        }
        catch (error) {
            if (error instanceof SyntaxError)
                state = restoreDemoState();
            else
                storageAvailable = false;
        }
    }
    function persistState() {
        if (!storageAvailable)
            return;
        try {
            localStorage.setItem(assignmentsKey, JSON.stringify(takeSnapshot(state)));
        }
        catch {
            storageAvailable = false;
        }
    }
    function updateSchedule(callback) {
        if (storageAvailable && navigator.locks) {
            return navigator.locks.request(assignmentsKey, callback);
        }
        callback();
        return Promise.resolve();
    }
    function text() { return kotovaLocales[locale]; }
    function html(value) {
        return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
    }
    function parseDate(date) { return new Date(`${date}T00:00:00Z`); }
    function shiftDay(date, delta) {
        const result = parseDate(date);
        result.setUTCDate(result.getUTCDate() + delta);
        return result.toISOString().slice(0, 10);
    }
    function dateFormat(options) {
        return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
    }
    function formatTime(shift) { return `${shift.start}–${shift.end}`; }
    function isOpen(shift) { return shift.worker.length === 0; }
    function crewNames(crew) {
        return new Intl.ListFormat(locale).format(crew.map(person => person.name));
    }
    function clearAssignmentDraft() {
        selectedWorkerIds = undefined;
        assignmentQuery = "";
    }
    function workerSelection(shift) {
        return selectedWorkerIds ?? new Set(shift.worker.map(person => person.id));
    }
    function status(shift) {
        return isOpen(shift)
            ? `<span class="status open">${text().open}</span>`
            : `<span class="status">${text().assigned}</span>`;
    }
    function avatar(cleaner) {
        return `<span class="avatar ${html(cleaner.color)}" aria-hidden="true">${html(cleaner.initials)}</span>`;
    }
    function setText(id, value) {
        element(id).textContent = String(value);
    }
    function notify(message) {
        window.clearTimeout(noticeTimer);
        notice.textContent = message;
        notice.hidden = false;
        announcement.textContent = message;
        noticeTimer = window.setTimeout(() => { notice.hidden = true; }, 5000);
    }
    function notifySaved(message) {
        notify(storageAvailable ? message : `${message} ${text().memoryOnly}`);
    }
    function localizePage() {
        const copy = text();
        document.documentElement.lang = locale;
        document.title = `${copy.planner} · Kotova`;
        document.querySelector('meta[name="description"]')?.setAttribute("content", copy.description);
        language.value = locale;
        document.querySelectorAll("[data-copy], [data-label]").forEach(node => {
            const key = (node.dataset.copy ?? node.dataset.label);
            const value = copy[key];
            if (typeof value !== "string")
                return;
            if (node.dataset.copy)
                node.textContent = value;
            else
                node.setAttribute("aria-label", value);
        });
    }
    function renderWeek() {
        const weekday = dateFormat({ weekday: "short" });
        const accessibleDate = dateFormat({ weekday: "long", day: "numeric", month: "long" });
        const thursday = parseDate(shiftDay(week, 3));
        const yearStart = new Date(thursday);
        yearStart.setUTCMonth(0, 1);
        const dayOfYear = (thursday.getTime() - yearStart.getTime()) / 86_400_000 + 1;
        const weekNumber = String(Math.ceil(dayOfYear / 7)).padStart(2, "0");
        const [year, month, dayOfMonth] = week.split("-");
        setText("week-label", `${text().week} ${weekNumber} (${dayOfMonth}.${month}.${year})`);
        days.innerHTML = Array.from({ length: 7 }, (_, index) => {
            const date = shiftDay(week, index);
            const value = parseDate(date);
            const dailyShifts = state.timetable.shiftsOn(date);
            const openCount = dailyShifts.filter(isOpen).length;
            const dot = openCount ? "open" : dailyShifts.length ? "covered" : "";
            return `<button class="day-button" type="button" data-day="${date}" aria-pressed="${date === day}"
        aria-label="${accessibleDate.format(value)}, ${text().dayStatus(dailyShifts.length, openCount)}">
        <span>${weekday.format(value)}</span><strong>${value.getUTCDate()}</strong><i class="day-dot ${dot}" aria-hidden="true"></i>
      </button>`;
        }).join("");
    }
    function shiftRow(shift) {
        const copy = text();
        const [cleaner, ...additional] = shift.worker;
        return `<button class="shift-row" type="button" data-shift="${html(shift.id)}" aria-controls="shift-details" aria-pressed="${shift.id === selectedShiftId}">
      <span class="shift-time">${formatTime(shift)}</span>
      <span class="shift-site"><strong>${html(shift.site.name)}</strong><small>${html(shift.site.details[locale].type)}</small></span>
      <span class="shift-cleaner ${cleaner ? "" : "unassigned"}"${additional.length ? ` title="${html(crewNames(shift.worker))}"` : ""}>
        ${cleaner ? avatar(cleaner) : ""}<span class="shift-cleaner-name">${html(cleaner?.name ?? copy.unassigned)}</span>
        ${additional.length ? `<span class="crew-count" aria-hidden="true">+${additional.length}</span><span class="sr-only">, ${html(crewNames(additional))}</span>` : ""}
      </span>
      ${status(shift)}<i class="icon chevron right" aria-hidden="true"></i>
    </button>`;
    }
    function renderBoard() {
        const copy = text();
        const managing = page === "management";
        const title = managing ? copy.management : copy.planner;
        setText("page-title", title);
        setText("breadcrumb", title);
        setText("page-description", managing ? copy.managementDescription : copy.plannerDescription);
        element("planner-actions").hidden = managing;
        element("reset-demo").hidden = !managing;
        element("planner-page").hidden = managing;
        element("management-page").hidden = !managing;
        document.querySelectorAll("[data-page]").forEach(button => {
            button.setAttribute("aria-pressed", String(button.dataset.page === page));
        });
        document.querySelectorAll("[data-filter]").forEach(button => {
            button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
        });
        if (managing) {
            window.clearTimeout(shiftEndTimer);
            renderManagement();
            return;
        }
        const dailyShifts = state.timetable.shiftsOn(day);
        const open = dailyShifts.filter(isOpen);
        const visibleShifts = filter === "open" ? open : dailyShifts;
        const selected = visibleShifts.find(shift => shift.id === selectedShiftId) ?? visibleShifts.find(isOpen) ?? visibleShifts[0];
        if (selectedShiftId !== selected?.id)
            clearAssignmentDraft();
        selectedShiftId = selected?.id;
        setText("metric-total", dailyShifts.length);
        setText("metric-assigned", dailyShifts.length - open.length);
        setText("metric-open", open.length);
        setText("schedule-title", dateFormat({ weekday: "long", month: "long", day: "numeric" }).format(parseDate(day)));
        setText("schedule-subtitle", copy.count(visibleShifts.length));
        list.innerHTML = visibleShifts.length ? visibleShifts.map(shiftRow).join("") : `
      <div class="empty-list">
        <strong>${dailyShifts.length ? copy.noOpen : copy.noShifts}</strong>
        <p>${dailyShifts.length ? copy.noOpenHelp : copy.noShiftsHelp}</p>
      </div>`;
        renderDetails(selected);
    }
    function activeWorkers(assigned = []) {
        return state.workers.filter(person => !state.removedWorkerIds.includes(person.id) ||
            assigned.some(worker => worker.id === person.id));
    }
    function activeSites() {
        return state.sites.filter(site => !state.removedSiteIds.includes(site.id));
    }
    function sortEntries(entries, priority) {
        return entries.sort((left, right) => {
            return priority(left) - priority(right) || nameOrder.compare(left.name, right.name);
        });
    }
    function renderManagement() {
        const shifts = state.timetable.shifts;
        const assignedWorkers = new Set(shifts.flatMap(shift => shift.worker.map(person => person.id)));
        const assignedSites = new Set(shifts.map(shift => shift.site.id));
        const chevron = '<i class="icon chevron right" aria-hidden="true"></i>';
        element("managed-workers").innerHTML = sortEntries(activeWorkers(), cleaner => assignedWorkers.has(cleaner.id) ? 0 : 1).map(cleaner => `<li><button type="button" class="management-entry" data-edit="worker" data-record-id="${html(cleaner.id)}">
        ${avatar(cleaner)}<strong>${html(cleaner.name)}</strong>${chevron}</button></li>`).join("") ||
            `<li class="management-empty">${text().noWorkers}</li>`;
        element("managed-sites").innerHTML = sortEntries(activeSites(), site => assignedSites.has(site.id) ? 0 : 1).map(site => `<li><button type="button" class="management-entry" data-edit="site" data-record-id="${html(site.id)}">
        <span class="site-icon"><i class="icon building" aria-hidden="true"></i></span>
        <span><strong>${html(site.name)}</strong><small>${html(site.location)}</small></span>${chevron}</button></li>`).join("") ||
            `<li class="management-empty">${text().noSites}</li>`;
    }
    function candidate(shift, cleaner, selection) {
        const copy = text();
        const current = shift.worker.some(person => person.id === cleaner.id);
        const conflict = !current && state.timetable.findConflict(shift, cleaner);
        const candidateState = current ? copy.current : conflict ? copy.busy : copy.available;
        const markup = `<label class="candidate">
      <input type="checkbox" name="cleaner" value="${html(cleaner.id)}" ${selection.has(cleaner.id) ? "checked" : ""}>
      ${avatar(cleaner)}<span class="candidate-name">${html(cleaner.name)}</span>
      <span class="candidate-state ${current ? "current" : conflict ? "conflict" : ""}">${candidateState}</span>
    </label>`;
        return { name: cleaner.name, priority: current ? 0 : conflict ? 2 : 1, markup };
    }
    function renderDetails(shift) {
        window.clearTimeout(shiftEndTimer);
        const copy = text();
        const heading = `<header class="details-heading"><h2 id="details-title" tabindex="-1">${copy.shiftDetails}</h2></header>`;
        if (!shift) {
            details.innerHTML = `${heading}<div class="details-empty"><p>${copy.selectShift}</p></div>`;
            return;
        }
        const site = shift.site;
        const siteDetails = site.details[locale];
        const crew = shift.worker;
        const selection = workerSelection(shift);
        const now = Date.now();
        const ended = shift.hasEnded(now);
        const candidates = ended ? [] : activeWorkers(crew).map(cleaner => candidate(shift, cleaner, selection));
        const date = dateFormat({ day: "numeric", month: "short", year: "numeric" }).format(parseDate(shift.date));
        details.innerHTML = `${heading}
      <div class="details-body">
        <div class="site-overview">
          <span class="site-icon"><i class="icon building" aria-hidden="true"></i></span>
          <div><h3>${html(site.name)}</h3><p>${html(siteDetails.type)}</p></div>
          ${status(shift)}
        </div>
        <dl class="shift-facts">
          <div><dt>${copy.date}</dt><dd>${date}</dd></div>
          <div><dt>${copy.time}</dt><dd>${formatTime(shift)}</dd></div>
          <div><dt>${copy.address}</dt><dd>${html(site.location)}</dd></div>
          <div><dt>${copy.tasks}</dt><dd>${html(siteDetails.tasks)}</dd></div>
        </dl>
        ${ended ? `<div class="locked-assignment">
          <strong>${copy.workers}</strong>
          <span>${html(crew.length ? crewNames(crew) : copy.unassigned)}</span>
          <p>${copy.shiftLocked}</p>
        </div>` : `<form class="assignment" id="assignment">
          <fieldset>
            <legend>${crew.length ? copy.reassignCleaner : copy.assignCleaner}</legend>
            <p class="assignment-help">${copy.chooseCleaner}</p>
            <label class="assignment-search">
              <span class="sr-only">${copy.searchCleaners}</span>
              <input type="search" id="assignment-search" placeholder="${copy.searchCleaners}" value="${html(assignmentQuery)}">
            </label>
            <div class="assignment-candidates">${sortEntries(candidates, entry => entry.priority).map(entry => entry.markup).join("")}</div>
            <p class="search-empty" id="assignment-empty" role="status" hidden>${copy.noMatches}</p>
          </fieldset>
          <div class="conflict-message" id="conflict" role="status" aria-atomic="true" hidden>
            <strong>${copy.conflictTitle}</strong><span id="conflict-detail"></span>
          </div>
          <div class="assignment-footer">
            <p class="crew-selection" id="crew-selection" role="status"></p>
            <button type="submit" class="primary-button" id="confirm-assignment" disabled>${copy.confirmAssignment}</button>
          </div>
        </form>`}
      </div>`;
        if (ended)
            return;
        shiftEndTimer = window.setTimeout(() => {
            const focusWasInDetails = details.contains(document.activeElement);
            renderDetails(shift);
            if (focusWasInDetails)
                element("details-title").focus({ preventScroll: true });
        }, Math.min(shift.endsAt - now, 2_147_483_647));
        const form = element("assignment");
        const search = element("assignment-search");
        search.addEventListener("input", () => {
            assignmentQuery = search.value;
            filterCandidates();
        });
        search.addEventListener("keydown", event => {
            if (event.key === "Enter")
                event.preventDefault();
        });
        form.addEventListener("change", event => {
            const input = event.target;
            if (!(input instanceof HTMLInputElement) || input.name !== "cleaner")
                return;
            selectedWorkerIds = workerSelection(shift);
            if (input.checked)
                selectedWorkerIds.add(input.value);
            else
                selectedWorkerIds.delete(input.value);
            renderAssignmentState(shift);
        });
        form.addEventListener("submit", event => {
            event.preventDefault();
            void saveAssignment(shift, [...workerSelection(shift)]);
        });
        filterCandidates();
        renderAssignmentState(shift);
    }
    function filterCandidates() {
        const query = normalizeSearch(assignmentQuery, locale);
        let hasMatches = false;
        details.querySelectorAll(".candidate").forEach(row => {
            const name = normalizeSearch(row.querySelector(".candidate-name")?.textContent ?? "", locale);
            row.hidden = !containsInOrder(name, query);
            if (!row.hidden)
                hasMatches = true;
        });
        element("assignment-empty").hidden = hasMatches;
    }
    function renderAssignmentState(shift) {
        const copy = text();
        const selection = workerSelection(shift);
        const overlaps = activeWorkers(shift.worker).flatMap(person => {
            if (!selection.has(person.id))
                return [];
            const conflict = state.timetable.findConflict(shift, person);
            return conflict ? [copy.conflict(person.name, conflict.site.name, formatTime(conflict))] : [];
        });
        const changed = selection.size !== shift.worker.length || shift.worker.some(person => !selection.has(person.id));
        const warning = element("conflict");
        element("confirm-assignment").disabled = !changed || overlaps.length > 0;
        setText("crew-selection", copy.selectedCount(selection.size));
        warning.hidden = overlaps.length === 0;
        if (overlaps.length)
            setText("conflict-detail", `${overlaps.join(" ")} ${copy.adjustCrew}`);
    }
    async function saveAssignment(shift, workerIds) {
        try {
            await updateSchedule(() => {
                reloadState();
                const choices = activeWorkers(state.timetable.findShift(shift.id)?.worker);
                const crew = workerIds.map(id => choices.find(person => person.id === id)).filter(person => person !== undefined);
                const result = crew.length === workerIds.length ? state.timetable.assignCleaners(shift.id, crew) : undefined;
                const focusWasInDetails = details.contains(document.activeElement);
                if (!result?.ok) {
                    render();
                    if (focusWasInDetails)
                        document.getElementById("details-title")?.focus({ preventScroll: true });
                    if (result?.conflict && result.worker) {
                        notify(text().conflict(result.worker.name, result.conflict.site.name, formatTime(result.conflict)));
                    }
                    else {
                        notify(result?.reason === "past" ? text().shiftLocked : text().updateFailed);
                    }
                    return;
                }
                persistState();
                clearAssignmentDraft();
                render();
                if (focusWasInDetails)
                    element("details-title").focus({ preventScroll: true });
                const site = shift.site.name;
                const copy = text();
                const message = crew.length ? copy.saved(crewNames(crew), site, crew.length) : copy.reopened(site);
                notifySaved(message);
            });
        }
        catch {
            notify(text().updateFailed);
        }
    }
    function render() {
        if (selectedWorkerIds) {
            const assigned = selectedShiftId ? state.timetable.findShift(selectedShiftId)?.worker : undefined;
            const choices = activeWorkers(assigned);
            selectedWorkerIds = new Set([...selectedWorkerIds].filter(id => choices.some(person => person.id === id)));
        }
        renderWeek();
        renderBoard();
    }
    function changeWeek(delta) {
        week = shiftDay(week, delta);
        day = shiftDay(day, delta);
        render();
    }
    element("previous-week").addEventListener("click", () => changeWeek(-7));
    element("next-week").addEventListener("click", () => changeWeek(7));
    days.addEventListener("click", event => {
        const button = event.target.closest("[data-day]");
        if (!button?.dataset.day)
            return;
        day = button.dataset.day;
        render();
        days.querySelector(`[data-day="${day}"]`)?.focus({ preventScroll: true });
    });
    list.addEventListener("click", event => {
        const button = event.target.closest("[data-shift]");
        if (!button?.dataset.shift)
            return;
        if (selectedShiftId !== button.dataset.shift)
            clearAssignmentDraft();
        selectedShiftId = button.dataset.shift;
        renderBoard();
        if (window.matchMedia("(max-width: 1010px)").matches) {
            element("details-title").focus();
        }
        else {
            list.querySelector(`[data-shift="${CSS.escape(selectedShiftId)}"]`)?.focus({ preventScroll: true });
        }
    });
    document.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", () => {
            page = button.dataset.page === "management" ? "management" : "planner";
            renderBoard();
        });
    });
    document.querySelectorAll("[data-filter]").forEach(button => {
        button.addEventListener("click", () => {
            filter = button.dataset.filter === "open" ? "open" : "all";
            renderBoard();
        });
    });
    language.addEventListener("change", () => {
        if (language.value !== "fi" && language.value !== "en" && language.value !== "sv")
            return;
        locale = language.value;
        try {
            localStorage.setItem(languageKey, locale);
        }
        catch {
            storageAvailable = false;
        }
        notice.hidden = true;
        announcement.textContent = "";
        localizePage();
        render();
    });
    function applyTheme(preference) {
        const root = document.documentElement;
        if (preference === "light" || preference === "dark") {
            root.dataset.theme = preference;
            theme.value = preference;
        }
        else {
            delete root.dataset.theme;
            theme.value = "system";
        }
    }
    theme.addEventListener("change", () => {
        applyTheme(theme.value);
        try {
            localStorage.setItem(themeKey, theme.value);
        }
        catch { /* The choice still applies on this page. */ }
    });
    function createTextField(label, name, limit, value = "") {
        return `<label>${label}<input type="text" name="${name}" maxlength="${limit}" value="${html(value)}" required></label>`;
    }
    function createSearchField(label, name, required = false) {
        return `<div class="search-picker" id="picker-${name}">
      <label id="label-${name}" for="create-${name}">${label}</label>
      <div class="search-picker-control">
        <input type="text" id="create-${name}" role="combobox" autocomplete="off" aria-autocomplete="list"
          aria-expanded="false" aria-controls="options-${name}" ${required ? "required" : ""}>
        <i class="icon chevron down" aria-hidden="true"></i>
      </div>
      <input type="hidden" name="${name}">
      <ul class="search-options" id="options-${name}" role="listbox" aria-labelledby="label-${name}" hidden></ul>
      <p class="search-empty" role="status" hidden>${text().noMatches}</p>
    </div>`;
    }
    function showCreate(kind, id) {
        const worker = id && kind === "worker" ? activeWorkers().find(person => person.id === id) : undefined;
        const site = id && kind === "site" ? activeSites().find(item => item.id === id) : undefined;
        if (id && !worker && !site)
            return;
        createKind = kind;
        editingId = id;
        const copy = text();
        const fields = element("create-fields");
        element("create-error").hidden = true;
        element("delete-entry").hidden = !id;
        if (kind === "worker") {
            setText("create-title", worker ? copy.editWorker : copy.newWorker);
            setText("save-create", worker ? copy.saveChanges : copy.saveWorker);
            fields.innerHTML = createTextField(copy.workerName, "name", 80, worker?.name);
        }
        else if (kind === "site") {
            setText("create-title", site ? copy.editSite : copy.newSite);
            setText("save-create", site ? copy.saveChanges : copy.saveSite);
            fields.innerHTML = `${createTextField(copy.siteName, "name", 80, site?.name)}
        ${createTextField(copy.address, "location", 120, site?.location)}
        ${createTextField(copy.workType, "type", 80, site?.details[locale].type)}
        <label>${copy.tasks}<textarea name="tasks" maxlength="240" required>${html(site?.details[locale].tasks ?? "")}</textarea></label>`;
        }
        else {
            setText("create-title", copy.newShift);
            setText("save-create", copy.saveShift);
            const today = currentSiteDate();
            fields.innerHTML = `<label>${copy.date}<input type="date" name="date" value="${day < today ? today : day}" min="${today}" required></label>
        <div class="create-time">
          <label>${copy.startTime}<input type="time" name="start" required></label>
          <label>${copy.endTime}<input type="time" name="end" required></label>
        </div>
        ${createSearchField(copy.site, "site", true)}
        ${createSearchField(copy.cleaner, "worker")}`;
            const labels = { locale, chooseMatch: copy.chooseMatch };
            attachSearchPicker(element("picker-site"), activeSites(), { ...labels, placeholder: copy.searchSites });
            attachSearchPicker(element("picker-worker"), [{ id: "", name: copy.unassigned }, ...activeWorkers()], { ...labels, placeholder: copy.searchCleaners });
        }
        createDialog.showModal();
    }
    function createError(message) {
        setText("create-error", message);
        element("create-error").hidden = false;
    }
    function finishCreate(message, editedId) {
        persistState();
        createDialog.close();
        render();
        if (editedId) {
            const row = document.querySelector(`[data-record-id="${CSS.escape(editedId)}"]`);
            (row ?? element("page-title")).focus({ preventScroll: true });
        }
        notifySaved(message);
    }
    function createShift(field) {
        const copy = text();
        const site = activeSites().find(item => item.id === field("site"));
        const workerId = field("worker");
        const worker = activeWorkers().find(item => item.id === workerId);
        if (!site || (workerId && !worker)) {
            createError(copy.invalidSelection);
            return;
        }
        let shift;
        try {
            shift = new Shift(crypto.randomUUID(), field("date"), field("start"), field("end"), site, worker ? [worker] : []);
        }
        catch (error) {
            if (!(error instanceof RangeError))
                throw error;
            createError(copy.invalidTime);
            return;
        }
        const result = state.timetable.addShift(shift);
        if (!result.ok) {
            const conflict = result.conflict;
            if (result.reason === "past")
                createError(copy.pastStart);
            else if (result.reason === "invalidTime")
                createError(copy.invalidTime);
            else if (worker && conflict)
                createError(`${copy.conflict(worker.name, conflict.site.name, formatTime(conflict))} ${copy.adjustShift}`);
            else
                createError(copy.updateFailed);
            return;
        }
        day = shift.date;
        week = shiftDay(day, -((parseDate(day).getUTCDay() + 6) % 7));
        page = "planner";
        filter = "all";
        selectedShiftId = shift.id;
        clearAssignmentDraft();
        finishCreate(copy.shiftCreated);
    }
    async function saveNewEntry() {
        const kind = createKind;
        const id = editingId;
        const values = new FormData(createForm);
        const field = (name) => String(values.get(name) ?? "").trim();
        const copy = text();
        element("create-error").hidden = true;
        const saveButton = element("save-create");
        saveButton.disabled = true;
        try {
            await updateSchedule(() => {
                reloadState();
                if (kind === "shift") {
                    createShift(field);
                    return;
                }
                const name = field("name");
                if (!name) {
                    createError(copy.completeFields);
                    return;
                }
                if (kind === "worker") {
                    const worker = id ? activeWorkers().find(person => person.id === id) : undefined;
                    if (id && !worker) {
                        createError(copy.recordMissing);
                        return;
                    }
                    const parts = name.split(/\s+/);
                    const initials = (parts.length === 1 ? parts : [parts[0], parts[parts.length - 1]])
                        .map(part => Array.from(part)[0]).join("").toLocaleUpperCase(locale);
                    if (worker) {
                        worker.name = name;
                        worker.initials = initials;
                        finishCreate(copy.recordUpdated, id);
                    }
                    else {
                        state.workers.push(new Worker(crypto.randomUUID(), name, initials));
                        finishCreate(copy.workerCreated);
                    }
                }
                else {
                    const site = id ? activeSites().find(item => item.id === id) : undefined;
                    if (id && !site) {
                        createError(copy.recordMissing);
                        return;
                    }
                    const location = field("location");
                    const type = field("type");
                    const tasks = field("tasks");
                    if (!location || !type || !tasks) {
                        createError(copy.completeFields);
                        return;
                    }
                    if (site) {
                        const previous = site.details[locale];
                        const updatedDetails = (language) => ({
                            type: type === previous.type ? site.details[language].type : type,
                            tasks: tasks === previous.tasks ? site.details[language].tasks : tasks,
                        });
                        site.name = name;
                        site.location = location;
                        site.details = { fi: updatedDetails("fi"), en: updatedDetails("en"), sv: updatedDetails("sv") };
                        finishCreate(copy.recordUpdated, id);
                    }
                    else {
                        const details = { type, tasks };
                        state.sites.push(new Site(crypto.randomUUID(), name, location, { fi: details, en: details, sv: details }));
                        finishCreate(copy.siteCreated);
                    }
                }
            });
        }
        catch {
            createError(copy.updateFailed);
        }
        finally {
            saveButton.disabled = false;
        }
    }
    async function deleteEntry() {
        const id = editingId;
        const kind = createKind;
        const copy = text();
        if (!id || kind === "shift" || !window.confirm(copy.deleteConfirm))
            return;
        const removeButton = element("delete-entry");
        const saveButton = element("save-create");
        removeButton.disabled = true;
        saveButton.disabled = true;
        try {
            await updateSchedule(() => {
                reloadState();
                const shifts = state.timetable.shifts;
                if (kind === "worker") {
                    if (!activeWorkers().some(person => person.id === id)) {
                        createError(copy.recordMissing);
                        return;
                    }
                    if (shifts.some(shift => shift.worker.some(person => person.id === id)))
                        state.removedWorkerIds.push(id);
                    else
                        state.workers = state.workers.filter(person => person.id !== id);
                }
                else {
                    if (!activeSites().some(site => site.id === id)) {
                        createError(copy.recordMissing);
                        return;
                    }
                    if (shifts.some(shift => shift.site.id === id))
                        state.removedSiteIds.push(id);
                    else
                        state.sites = state.sites.filter(site => site.id !== id);
                }
                finishCreate(copy.recordDeleted, id);
            });
        }
        catch {
            createError(copy.recordUpdateFailed);
        }
        finally {
            removeButton.disabled = false;
            saveButton.disabled = false;
        }
    }
    document.querySelectorAll("[data-create]").forEach(button => {
        button.addEventListener("click", () => {
            const kind = button.dataset.create;
            if (kind === "worker" || kind === "site" || kind === "shift")
                showCreate(kind);
        });
    });
    element("management-page").addEventListener("click", event => {
        const button = event.target.closest("[data-edit]");
        const kind = button?.dataset.edit;
        if (button?.dataset.recordId && (kind === "worker" || kind === "site"))
            showCreate(kind, button.dataset.recordId);
    });
    element("delete-entry").addEventListener("click", () => { void deleteEntry(); });
    element("cancel-create").addEventListener("click", () => createDialog.close());
    createForm.addEventListener("invalid", event => {
        const field = event.target;
        if (!(field instanceof HTMLInputElement) || field.name !== "date" || !field.validity.rangeUnderflow)
            return;
        event.preventDefault();
        createError(text().pastStart);
        field.focus();
    }, true);
    createForm.addEventListener("submit", event => {
        event.preventDefault();
        void saveNewEntry();
    });
    element("reset-demo").addEventListener("click", () => {
        dialog.returnValue = "";
        dialog.showModal();
    });
    async function resetDemo() {
        try {
            await updateSchedule(() => {
                state = restoreDemoState();
                persistState();
                day = firstDay;
                week = firstDay;
                page = "planner";
                filter = "all";
                selectedShiftId = demoShiftId;
                clearAssignmentDraft();
                render();
                element("page-title").focus();
                notifySaved(text().resetDone);
            });
        }
        catch {
            notify(text().updateFailed);
        }
    }
    dialog.addEventListener("close", () => {
        if (dialog.returnValue === "reset")
            void resetDemo();
    });
    window.addEventListener("storage", event => {
        if (event.key === themeKey || event.key === null)
            applyTheme(event.newValue);
        if (event.key === assignmentsKey || event.key === null) {
            reloadState();
            render();
        }
    });
    try {
        applyTheme(localStorage.getItem(themeKey));
    }
    catch {
        applyTheme(null);
    }
    reloadState();
    localizePage();
    render();
})();
