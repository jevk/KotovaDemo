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
    openDescription: "Katso päivän vuorot, joihin tarvitaan siivooja.",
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
    localTime: "Ajat ovat kohteiden paikallista aikaa",
    shiftDetails: "Vuoron tiedot",
    resetTitle: "Palautetaanko demo?",
    resetDescription: "Tekemäsi muutokset poistetaan ja kuvitteellinen vuorolista palautetaan.",
    cancel: "Peruuta",
    resetDone: "Kuvitteellinen vuorolista palautettiin.",
    open: "Avoin",
    unassigned: "Ei siivoojaa",
    management: "Hallinta",
    managementDescription: "Lisää kuvitteellisia siivoojia ja kohteita vuorosuunnittelua varten.",
    workers: "Siivoojat",
    sites: "Kohteet",
    newWorker: "Uusi siivooja",
    newSite: "Uusi kohde",
    newShift: "Uusi vuoro",
    workerName: "Siivoojan nimi",
    siteName: "Kohteen nimi",
    workType: "Siivoustyyppi",
    startTime: "Alkaa",
    endTime: "Päättyy",
    selectSite: "Valitse kohde",
    saveWorker: "Lisää siivooja",
    saveSite: "Lisää kohde",
    saveShift: "Luo vuoro",
    completeFields: "Täytä kaikki kentät.",
    invalidTime: "Valitse kelvollinen päivä ja päättymisaika, joka on alkamisajan jälkeen.",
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
    assignCleaner: "Osoita siivooja",
    reassignCleaner: "Vaihda siivoojaa",
    chooseCleaner: "Valitse siivooja vuoroon.",
    current: "Nykyinen",
    available: "Vapaa",
    busy: "Varattu",
    confirmAssignment: "Vahvista valinta",
    removeAssignment: "Avaa vuoro uudelleen",
    conflictTitle: "Päällekkäinen vuoro",
    chooseAnother: "Valitse vapaa siivooja.",
    noAlternatives: "Vapaita siivoojia ei ole.",
    updateFailed: "Vuoroa ei voitu päivittää.",
    memoryOnly: "Selain ei salli tallennusta. Muutos säilyy, kunnes lataat sivun uudelleen.",
    count: (count) => `${count} vuoroa`,
    dayStatus: (count, open) => `${count} vuoroa, joista ${open} avoinna`,
    conflict: (name, site, time) => `Siivoojalla ${name} on jo vuoro kohteessa ${site} klo ${time}.`,
    saved: (name, site) => `Siivooja ${name} osoitettiin kohteeseen ${site}.`,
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
    openDescription: "See which shifts still need a cleaner on the selected day.",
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
    localTime: "All times shown in local site time",
    shiftDetails: "Shift details",
    resetTitle: "Reset the demo?",
    resetDescription: "This removes your changes and restores the fictional demo records.",
    cancel: "Cancel",
    resetDone: "The fictional schedule was restored.",
    open: "Open",
    unassigned: "Unassigned",
    management: "Management",
    managementDescription: "Add fictional cleaners and sites to use when planning shifts.",
    workers: "Cleaners",
    sites: "Sites",
    newWorker: "New cleaner",
    newSite: "New site",
    newShift: "New shift",
    workerName: "Cleaner name",
    siteName: "Site name",
    workType: "Cleaning type",
    startTime: "Starts",
    endTime: "Ends",
    selectSite: "Select a site",
    saveWorker: "Add cleaner",
    saveSite: "Add site",
    saveShift: "Create shift",
    completeFields: "Fill in all fields.",
    invalidTime: "Choose a valid date and an end time after the start time.",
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
    assignCleaner: "Assign a cleaner",
    reassignCleaner: "Change cleaner",
    chooseCleaner: "Choose a cleaner for this shift.",
    current: "Current",
    available: "Available",
    busy: "Booked",
    confirmAssignment: "Confirm assignment",
    removeAssignment: "Reopen shift",
    conflictTitle: "Overlapping shift",
    chooseAnother: "Choose an available cleaner.",
    noAlternatives: "No other cleaners are available.",
    updateFailed: "The shift could not be updated.",
    memoryOnly: "Browser storage is unavailable. The change lasts until you reload.",
    count: count => `${count} ${count === 1 ? "shift" : "shifts"}`,
    dayStatus: (count, open) => `${count} ${count === 1 ? "shift" : "shifts"}, ${open} open`,
    conflict: (name, site, time) => `${name} is already assigned to ${site}, ${time}.`,
    saved: (name, site) => `${name} was assigned to ${site}.`,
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
    openDescription: "Se vilka pass som behöver en städare den valda dagen.",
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
    localTime: "Alla tider visas i lokal tid för objektet",
    shiftDetails: "Passinformation",
    resetTitle: "Återställa demon?",
    resetDescription: "Dina ändringar rensas och det fiktiva schemat återställs.",
    cancel: "Avbryt",
    resetDone: "Det fiktiva schemat återställdes.",
    open: "Ledigt",
    unassigned: "Ingen städare",
    management: "Administration",
    managementDescription: "Lägg till fiktiva städare och objekt att använda vid schemaplanering.",
    workers: "Städare",
    sites: "Objekt",
    newWorker: "Ny städare",
    newSite: "Nytt objekt",
    newShift: "Nytt pass",
    workerName: "Städarens namn",
    siteName: "Objektets namn",
    workType: "Typ av städning",
    startTime: "Börjar",
    endTime: "Slutar",
    selectSite: "Välj objekt",
    saveWorker: "Lägg till städare",
    saveSite: "Lägg till objekt",
    saveShift: "Skapa pass",
    completeFields: "Fyll i alla fält.",
    invalidTime: "Välj ett giltigt datum och en sluttid efter starttiden.",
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
    assignCleaner: "Tilldela en städare",
    reassignCleaner: "Byt städare",
    chooseCleaner: "Välj en städare för passet.",
    current: "Tilldelad",
    available: "Tillgänglig",
    busy: "Bokad",
    confirmAssignment: "Bekräfta tilldelning",
    removeAssignment: "Öppna passet igen",
    conflictTitle: "Överlappande pass",
    chooseAnother: "Välj en tillgänglig städare.",
    noAlternatives: "Inga andra städare är tillgängliga.",
    updateFailed: "Passet kunde inte uppdateras.",
    memoryOnly: "Webbläsaren kan inte spara. Ändringen gäller tills du laddar om sidan.",
    count: count => `${count} pass`,
    dayStatus: (count, open) => `${count} pass, varav ${open} lediga`,
    conflict: (name, site, time) => `${name} har redan ett pass på ${site} kl. ${time}.`,
    saved: (name, site) => `${name} tilldelades passet på ${site}.`,
    reopened: site => `Passet på ${site} är ledigt igen.`,
};
const kotovaLocales = { fi: finnish, en: english, sv: swedish };
var Kotova;
(function (Kotova) {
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
        worker;
        constructor(id, date, start, end, site, worker = null) {
            this.id = id;
            this.date = date;
            this.start = start;
            this.end = end;
            this.site = site;
            this.worker = worker;
            const parsedDate = new Date(`${date}T00:00:00Z`);
            if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsedDate.getTime()) ||
                parsedDate.toISOString().slice(0, 10) !== date ||
                ![start, end].every(time => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) ||
                start >= end) {
                throw new RangeError("A shift requires an ISO date and an increasing same-day time range.");
            }
        }
        overlaps(other) {
            return this.date === other.date && this.start < other.end && other.start < this.end;
        }
        withWorker(worker) {
            return new Shift(this.id, this.date, this.start, this.end, this.site, worker);
        }
    }
    Kotova.Shift = Shift;
    class Timetable {
        entries = new Map();
        get shifts() { return [...this.entries.values()]; }
        findShift(id) { return this.entries.get(id); }
        shiftsOn(date) {
            return this.shifts.filter(shift => shift.date === date)
                .sort((left, right) => left.start.localeCompare(right.start));
        }
        findConflict(shift, worker) {
            return this.shifts.find(other => other.id !== shift.id &&
                other.worker?.id === worker.id && shift.overlaps(other));
        }
        addShift(shift) {
            if (this.entries.has(shift.id))
                return { ok: false };
            return this.saveShift(shift);
        }
        assignCleaner(shiftId, worker) {
            const shift = this.findShift(shiftId);
            if (!shift)
                return { ok: false };
            return this.saveShift(shift.withWorker(worker));
        }
        saveShift(shift) {
            const conflict = shift.worker && this.findConflict(shift, shift.worker);
            if (conflict)
                return { ok: false, conflict };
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
        new Kotova.Shift("mon-alder", Kotova.demoFirstDay, "07:00", "09:00", office, liisa),
        new Kotova.Shift("mon-riverside", Kotova.demoFirstDay, "09:00", "11:30", clinic),
        new Kotova.Shift("mon-maple", Kotova.demoFirstDay, "10:00", "12:00", apartments, matti),
        new Kotova.Shift("mon-northline", Kotova.demoFirstDay, "13:00", "15:00", studio, teppo),
        new Kotova.Shift("tue-alder", "2026-12-08", "07:00", "09:00", office, liisa),
        new Kotova.Shift("tue-maple", "2026-12-08", "10:00", "12:00", apartments, matti),
        new Kotova.Shift("wed-riverside", "2026-12-09", "09:00", "11:30", clinic, teppo),
        new Kotova.Shift("wed-northline", "2026-12-09", "13:00", "15:00", studio),
        new Kotova.Shift("thu-maple", "2026-12-10", "10:00", "12:00", apartments, matti),
        new Kotova.Shift("fri-alder", "2026-12-11", "07:00", "09:00", office, liisa),
        new Kotova.Shift("fri-riverside", "2026-12-11", "09:00", "11:30", clinic, teppo),
        new Kotova.Shift("next-alder", "2026-12-14", "07:00", "09:00", office, liisa),
    ];
    function createDemoState(overrides) {
        const saved = overrides && typeof overrides === "object" ? overrides : undefined;
        const timetable = new Kotova.Timetable();
        for (const shift of demoShifts) {
            const workerId = saved?.[shift.id];
            const worker = workerId === null ? null : demoWorkers.find(person => person.id === workerId) ?? shift.worker;
            if (!timetable.addShift(shift.withWorker(worker)).ok) {
                if (saved)
                    return createDemoState();
                throw new Error(`Invalid demo shift ${shift.id}`);
            }
        }
        return { workers: [...demoWorkers], sites: [...demoSites], timetable };
    }
    function takeSnapshot(state) {
        return {
            workers: state.workers,
            sites: state.sites,
            shifts: state.timetable.shifts.map(({ id, date, start, end, site, worker }) => ({
                id, date, start, end, siteId: site.id, workerId: worker?.id ?? null,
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
            // Use current sample details for existing IDs while keeping user-created records.
            const workers = saved.workers.map(({ id, name, initials, color }) => demoWorkers.find(worker => worker.id === id) ?? new Kotova.Worker(id, name, initials, color));
            const sites = saved.sites.map(({ id, name, location, details }) => demoSites.find(site => site.id === id) ?? new Kotova.Site(id, name, location, details));
            if (!workers.every(worker => [worker.id, worker.name, worker.initials, worker.color].every(value => typeof value === "string")) ||
                !sites.every(site => [site.id, site.name, site.location].every(value => typeof value === "string") &&
                    ["fi", "en", "sv"].every(locale => typeof site.details[locale]?.type === "string" &&
                        typeof site.details[locale]?.tasks === "string")) ||
                new Set(workers.map(worker => worker.id)).size !== workers.length ||
                new Set(sites.map(site => site.id)).size !== sites.length)
                return createDemoState();
            const timetable = new Kotova.Timetable();
            for (const { id, date, start, end, siteId, workerId } of saved.shifts) {
                const site = sites.find(item => item.id === siteId);
                const worker = workers.find(item => item.id === workerId);
                if (typeof id !== "string" || !site || (workerId !== null && !worker))
                    return createDemoState();
                if (!timetable.addShift(new Kotova.Shift(id, date, start, end, site, worker)).ok)
                    return createDemoState();
            }
            return { workers, sites, timetable };
        }
        catch {
            return createDemoState();
        }
    }
    Kotova.restoreDemoState = restoreDemoState;
})(Kotova || (Kotova = {}));
(() => {
    const { demoFirstDay: firstDay, restoreDemoState, takeSnapshot, Worker, Site, Shift } = Kotova;
    const assignmentsKey = "kotova-demo-assignments-v1";
    const languageKey = "kotova-demo-language-v1";
    const themeKey = "kotova-demo-theme-v1";
    const demoShiftId = "mon-riverside";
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
    let view = "all";
    let selectedShiftId = demoShiftId;
    let selectedWorker;
    let noticeTimer;
    let createKind = "shift";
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
    function isOpen(shift) { return shift.worker === null; }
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
        const end = shiftDay(week, 6);
        setText("week-label", `${text().week} ${weekNumber} (${dayOfMonth}.${month}.${year})`);
        setText("open-count", state.timetable.shifts.filter(shift => shift.date >= week && shift.date <= end && isOpen(shift)).length);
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
        const cleaner = shift.worker;
        return `<button class="shift-row" type="button" data-shift="${html(shift.id)}" aria-controls="shift-details" aria-pressed="${shift.id === selectedShiftId}">
      <span class="shift-time">${formatTime(shift)}</span>
      <span class="shift-site"><strong>${html(shift.site.name)}</strong><small>${html(shift.site.details[locale].type)}</small></span>
      <span class="shift-cleaner ${cleaner ? "" : "unassigned"}">${cleaner ? avatar(cleaner) : ""}<span>${html(cleaner?.name ?? copy.unassigned)}</span></span>
      ${status(shift)}<i class="icon chevron right" aria-hidden="true"></i>
    </button>`;
    }
    function renderBoard() {
        const copy = text();
        const managing = view === "management";
        const title = managing ? copy.management : view === "open" ? copy.openShifts : copy.planner;
        setText("page-title", title);
        setText("breadcrumb", title);
        setText("page-description", managing ? copy.managementDescription : view === "open" ? copy.openDescription : copy.plannerDescription);
        element("planner-actions").hidden = managing;
        element("reset-demo").hidden = !managing;
        element("planner-page").hidden = managing;
        element("management-page").hidden = !managing;
        document.querySelectorAll("[data-view]").forEach(button => {
            button.setAttribute("aria-pressed", String(button.dataset.view === view));
        });
        if (managing) {
            renderManagement();
            return;
        }
        const dailyShifts = state.timetable.shiftsOn(day);
        const open = dailyShifts.filter(isOpen);
        const visibleShifts = view === "open" ? open : dailyShifts;
        const selected = visibleShifts.find(shift => shift.id === selectedShiftId) ?? visibleShifts.find(isOpen) ?? visibleShifts[0];
        if (selectedShiftId !== selected?.id)
            selectedWorker = undefined;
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
    function renderManagement() {
        element("managed-workers").innerHTML = state.workers.map(cleaner => `<li>${avatar(cleaner)}<strong>${html(cleaner.name)}</strong></li>`).join("");
        element("managed-sites").innerHTML = state.sites.map(site => `<li><span class="site-icon"><i class="icon building" aria-hidden="true"></i></span>
        <div><strong>${html(site.name)}</strong><p>${html(site.location)}</p></div></li>`).join("");
    }
    function candidate(shift, cleaner) {
        const copy = text();
        const current = shift.worker?.id === cleaner.id;
        const conflict = state.timetable.findConflict(shift, cleaner);
        const candidateState = current ? copy.current : conflict ? copy.busy : copy.available;
        return `<label class="candidate">
      <input type="radio" name="cleaner" value="${html(cleaner.id)}" ${cleaner.id === selectedWorker?.id ? "checked" : ""}>
      ${avatar(cleaner)}<span class="candidate-name">${html(cleaner.name)}</span>
      <span class="candidate-state ${current ? "current" : conflict ? "conflict" : ""}">${candidateState}</span>
    </label>`;
    }
    function renderDetails(shift) {
        const copy = text();
        const heading = `<header class="details-heading"><h2 id="details-title" tabindex="-1">${copy.shiftDetails}</h2></header>`;
        if (!shift) {
            details.innerHTML = `${heading}<div class="details-empty"><p>${copy.selectShift}</p></div>`;
            return;
        }
        const site = shift.site;
        const siteDetails = site.details[locale];
        const currentWorker = shift.worker;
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
        <form class="assignment" id="assignment">
          <fieldset>
            <legend>${currentWorker ? copy.reassignCleaner : copy.assignCleaner}</legend>
            <p class="assignment-help">${copy.chooseCleaner}</p>
            ${state.workers.map(cleaner => candidate(shift, cleaner)).join("")}
          </fieldset>
          <div class="conflict-message" id="conflict" role="status" aria-atomic="true" hidden>
            <strong>${copy.conflictTitle}</strong><span id="conflict-detail"></span>
          </div>
          <div class="assignment-footer">
            <button type="submit" class="primary-button" id="confirm-assignment" disabled>${copy.confirmAssignment}</button>
            ${currentWorker ? `<button type="button" class="secondary-button" id="remove-assignment">${copy.removeAssignment}</button>` : ""}
          </div>
        </form>
      </div>`;
        const form = element("assignment");
        form.addEventListener("change", () => {
            const worker = new FormData(form).get("cleaner");
            selectedWorker = state.workers.find(person => person.id === worker);
            renderAssignmentState(shift);
        });
        form.addEventListener("submit", event => {
            event.preventDefault();
            if (selectedWorker)
                void saveAssignment(shift, selectedWorker);
        });
        document.getElementById("remove-assignment")?.addEventListener("click", () => {
            void saveAssignment(shift, null);
        });
        renderAssignmentState(shift);
    }
    function renderAssignmentState(shift) {
        const copy = text();
        const cleaner = selectedWorker;
        const currentWorker = shift.worker;
        const conflict = cleaner && state.timetable.findConflict(shift, cleaner);
        const warning = element("conflict");
        element("confirm-assignment").disabled = !cleaner || !!conflict || currentWorker?.id === cleaner.id;
        if (!cleaner || !conflict) {
            warning.hidden = true;
            return;
        }
        const hasAlternative = state.workers.some(person => person.id !== currentWorker?.id && !state.timetable.findConflict(shift, person));
        warning.hidden = false;
        setText("conflict-detail", `${copy.conflict(cleaner.name, conflict.site.name, formatTime(conflict))} ${hasAlternative ? copy.chooseAnother : copy.noAlternatives}`);
    }
    async function saveAssignment(shift, worker) {
        try {
            await updateSchedule(() => {
                reloadState();
                const currentWorker = worker ? state.workers.find(person => person.id === worker.id) : null;
                const result = currentWorker === undefined ? undefined : state.timetable.assignCleaner(shift.id, currentWorker);
                const focusWasInDetails = details.contains(document.activeElement);
                if (!result?.ok) {
                    render();
                    if (focusWasInDetails)
                        document.getElementById("details-title")?.focus({ preventScroll: true });
                    if (result?.conflict && worker) {
                        notify(text().conflict(worker.name, result.conflict.site.name, formatTime(result.conflict)));
                    }
                    else
                        notify(text().updateFailed);
                    return;
                }
                persistState();
                selectedWorker = undefined;
                render();
                if (focusWasInDetails)
                    element("details-title").focus({ preventScroll: true });
                const site = shift.site.name;
                const copy = text();
                const message = worker ? copy.saved(worker.name, site) : copy.reopened(site);
                notifySaved(message);
            });
        }
        catch {
            notify(text().updateFailed);
        }
    }
    function render() {
        if (selectedWorker && !state.workers.some(person => person.id === selectedWorker?.id))
            selectedWorker = undefined;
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
            selectedWorker = undefined;
        selectedShiftId = button.dataset.shift;
        renderBoard();
        if (window.matchMedia("(max-width: 1010px)").matches) {
            element("details-title").focus();
        }
        else {
            list.querySelector(`[data-shift="${CSS.escape(selectedShiftId)}"]`)?.focus({ preventScroll: true });
        }
    });
    document.querySelectorAll("[data-view]").forEach(button => {
        button.addEventListener("click", () => {
            const value = button.dataset.view;
            view = value === "open" || value === "management" ? value : "all";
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
    function createTextField(label, name, limit) {
        return `<label>${label}<input type="text" name="${name}" maxlength="${limit}" required></label>`;
    }
    function createSelectField(label, name, placeholder, items, required = false) {
        return `<div class="create-select"><label for="create-${name}">${label}</label><span class="select-field">
      <select id="create-${name}" name="${name}" ${required ? "required" : ""}>
        <option value="">${placeholder}</option>
        ${items.map(item => `<option value="${html(item.id)}">${html(item.name)}</option>`).join("")}
      </select>
      <i class="icon chevron down" aria-hidden="true"></i>
    </span></div>`;
    }
    function showCreate(kind) {
        createKind = kind;
        const copy = text();
        const fields = element("create-fields");
        element("create-error").hidden = true;
        if (kind === "worker") {
            setText("create-title", copy.newWorker);
            setText("save-create", copy.saveWorker);
            fields.innerHTML = createTextField(copy.workerName, "name", 80);
        }
        else if (kind === "site") {
            setText("create-title", copy.newSite);
            setText("save-create", copy.saveSite);
            fields.innerHTML = `${createTextField(copy.siteName, "name", 80)}
        ${createTextField(copy.address, "location", 120)}
        ${createTextField(copy.workType, "type", 80)}
        <label>${copy.tasks}<textarea name="tasks" maxlength="240" required></textarea></label>`;
        }
        else {
            setText("create-title", copy.newShift);
            setText("save-create", copy.saveShift);
            fields.innerHTML = `<label>${copy.date}<input type="date" name="date" value="${day}" required></label>
        <div class="create-time">
          <label>${copy.startTime}<input type="time" name="start" required></label>
          <label>${copy.endTime}<input type="time" name="end" required></label>
        </div>
        ${createSelectField(copy.site, "site", copy.selectSite, state.sites, true)}
        ${createSelectField(copy.cleaner, "worker", copy.unassigned, state.workers)}`;
        }
        createDialog.showModal();
    }
    function createError(message) {
        setText("create-error", message);
        element("create-error").hidden = false;
    }
    function finishCreate(message) {
        persistState();
        createDialog.close();
        render();
        notifySaved(message);
    }
    function createShift(field) {
        const copy = text();
        const site = state.sites.find(item => item.id === field("site"));
        const workerId = field("worker");
        const worker = state.workers.find(item => item.id === workerId);
        if (!site || (workerId && !worker)) {
            createError(copy.invalidSelection);
            return;
        }
        let shift;
        try {
            shift = new Shift(crypto.randomUUID(), field("date"), field("start"), field("end"), site, worker);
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
            createError(worker && conflict
                ? `${copy.conflict(worker.name, conflict.site.name, formatTime(conflict))} ${copy.adjustShift}`
                : copy.updateFailed);
            return;
        }
        day = shift.date;
        week = shiftDay(day, -((parseDate(day).getUTCDay() + 6) % 7));
        view = "all";
        selectedShiftId = shift.id;
        selectedWorker = undefined;
        finishCreate(copy.shiftCreated);
    }
    async function saveNewEntry() {
        const kind = createKind;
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
                    const parts = name.split(/\s+/);
                    const initials = (parts.length === 1 ? parts : [parts[0], parts[parts.length - 1]])
                        .map(part => Array.from(part)[0]).join("").toLocaleUpperCase(locale);
                    state.workers.push(new Worker(crypto.randomUUID(), name, initials));
                    finishCreate(copy.workerCreated);
                }
                else {
                    const location = field("location");
                    const type = field("type");
                    const tasks = field("tasks");
                    if (!location || !type || !tasks) {
                        createError(copy.completeFields);
                        return;
                    }
                    const siteDetails = { type, tasks };
                    state.sites.push(new Site(crypto.randomUUID(), name, location, {
                        fi: siteDetails, en: siteDetails, sv: siteDetails,
                    }));
                    finishCreate(copy.siteCreated);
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
    document.querySelectorAll("[data-create]").forEach(button => {
        button.addEventListener("click", () => {
            const kind = button.dataset.create;
            if (kind === "worker" || kind === "site" || kind === "shift")
                showCreate(kind);
        });
    });
    element("cancel-create").addEventListener("click", () => createDialog.close());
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
                view = "all";
                selectedShiftId = demoShiftId;
                selectedWorker = undefined;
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
