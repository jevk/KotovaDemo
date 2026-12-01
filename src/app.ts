(() => {
  const { demoFirstDay: firstDay, restoreDemoState, takeSnapshot, Worker, Site, Shift, currentSiteDate, attachSearchPicker, normalizeSearch, containsInOrder } = Kotova;
  const assignmentsKey = "kotova-demo-assignments-v1";
  const languageKey = "kotova-demo-language-v1";
  const themeKey = "kotova-demo-theme-v1";
  const demoShiftId = "mon-riverside";
  const nameOrder = new Intl.Collator("fi", { sensitivity: "base" });

  function element<T extends HTMLElement = HTMLElement>(id: string): T {
    return document.getElementById(id) as T;
  }

  const language = element<HTMLSelectElement>("language");
  const theme = element<HTMLSelectElement>("theme");
  const days = element("week-days");
  const list = element("shift-list");
  const details = element("shift-details");
  const dialog = element<HTMLDialogElement>("reset-dialog");
  const createDialog = element<HTMLDialogElement>("create-dialog");
  const createForm = element<HTMLFormElement>("create-form");
  const notice = element("notice");
  const announcement = element("announcement");

  let storageAvailable = true;
  let state = restoreDemoState();
  let locale: Locale = "fi";
  let day = firstDay;
  let week = firstDay;
  let page: "planner" | "management" = "planner";
  let filter: "all" | "open" = "all";
  let selectedShiftId: string | undefined = demoShiftId;
  let selectedWorkerIds: Set<string> | undefined;
  let assignmentQuery = "";
  let noticeTimer: number | undefined;
  let shiftEndTimer: number | undefined;
  type EntryKind = "worker" | "site" | "shift";
  let createKind: EntryKind = "shift";
  let editingId: string | undefined;

  try {
    const savedLocale = localStorage.getItem(languageKey);
    if (savedLocale === "en" || savedLocale === "sv") locale = savedLocale;
  } catch {
    storageAvailable = false;
  }

  function reloadState() {
    if (!storageAvailable) return;
    try {
      const saved = localStorage.getItem(assignmentsKey);
      state = restoreDemoState(saved ? JSON.parse(saved) : undefined);
    } catch (error) {
      if (error instanceof SyntaxError) state = restoreDemoState();
      else storageAvailable = false;
    }
  }

  function persistState() {
    if (!storageAvailable) return;
    try {
      localStorage.setItem(assignmentsKey, JSON.stringify(takeSnapshot(state)));
    } catch {
      storageAvailable = false;
    }
  }

  function updateSchedule(callback: () => void) {
    if (storageAvailable && navigator.locks) {
      return navigator.locks.request(assignmentsKey, callback);
    }
    callback();
    return Promise.resolve();
  }

  function text() { return kotovaLocales[locale]; }

  function html(value: string) {
    return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  }

  function parseDate(date: string) { return new Date(`${date}T00:00:00Z`); }

  function shiftDay(date: string, delta: number) {
    const result = parseDate(date);
    result.setUTCDate(result.getUTCDate() + delta);
    return result.toISOString().slice(0, 10);
  }

  function dateFormat(options: Intl.DateTimeFormatOptions) {
    return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
  }

  function formatTime(shift: Kotova.Shift) { return `${shift.start}–${shift.end}`; }

  function isOpen(shift: Kotova.Shift) { return shift.worker.length === 0; }

  function crewNames(crew: readonly Kotova.Worker[]) {
    return new Intl.ListFormat(locale).format(crew.map(person => person.name));
  }

  function clearAssignmentDraft() {
    selectedWorkerIds = undefined;
    assignmentQuery = "";
  }

  function workerSelection(shift: Kotova.Shift) {
    return selectedWorkerIds ?? new Set(shift.worker.map(person => person.id));
  }

  function status(shift: Kotova.Shift) {
    return isOpen(shift)
      ? `<span class="status open">${text().open}</span>`
      : `<span class="status">${text().assigned}</span>`;
  }

  function avatar(cleaner: Kotova.Worker) {
    return `<span class="avatar ${html(cleaner.color)}" aria-hidden="true">${html(cleaner.initials)}</span>`;
  }

  function setText(id: string, value: string | number) {
    element(id).textContent = String(value);
  }

  function notify(message: string) {
    window.clearTimeout(noticeTimer);
    notice.textContent = message;
    notice.hidden = false;
    announcement.textContent = message;
    noticeTimer = window.setTimeout(() => { notice.hidden = true; }, 5000);
  }

  function notifySaved(message: string) {
    notify(storageAvailable ? message : `${message} ${text().memoryOnly}`);
  }

  function localizePage() {
    const copy = text();
    document.documentElement.lang = locale;
    document.title = `${copy.planner} · Kotova`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", copy.description);
    language.value = locale;

    document.querySelectorAll<HTMLElement>("[data-copy], [data-label]").forEach(node => {
      const key = (node.dataset.copy ?? node.dataset.label) as keyof typeof copy;
      const value = copy[key];
      if (typeof value !== "string") return;
      if (node.dataset.copy) node.textContent = value;
      else node.setAttribute("aria-label", value);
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

  function shiftRow(shift: Kotova.Shift) {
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
    document.querySelectorAll<HTMLElement>("[data-page]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.page === page));
    });
    document.querySelectorAll<HTMLElement>("[data-filter]").forEach(button => {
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
    if (selectedShiftId !== selected?.id) clearAssignmentDraft();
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

  function activeWorkers(assigned: readonly Kotova.Worker[] = []) {
    return state.workers.filter(person => !state.removedWorkerIds.includes(person.id) ||
      assigned.some(worker => worker.id === person.id));
  }

  function activeSites() {
    return state.sites.filter(site => !state.removedSiteIds.includes(site.id));
  }

  function sortEntries<T extends { name: string }>(entries: T[], priority: (entry: T) => number) {
    return entries.sort((left, right) => {
      return priority(left) - priority(right) || nameOrder.compare(left.name, right.name);
    });
  }

  function renderManagement() {
    const shifts = state.timetable.shifts;
    const assignedWorkers = new Set(shifts.flatMap(shift => shift.worker.map(person => person.id)));
    const assignedSites = new Set(shifts.map(shift => shift.site.id));
    const chevron = '<i class="icon chevron right" aria-hidden="true"></i>';
    element("managed-workers").innerHTML = sortEntries(activeWorkers(), cleaner => assignedWorkers.has(cleaner.id) ? 0 : 1).map(cleaner =>
      `<li><button type="button" class="management-entry" data-edit="worker" data-record-id="${html(cleaner.id)}">
        ${avatar(cleaner)}<strong>${html(cleaner.name)}</strong>${chevron}</button></li>`).join("") ||
      `<li class="management-empty">${text().noWorkers}</li>`;
    element("managed-sites").innerHTML = sortEntries(activeSites(), site => assignedSites.has(site.id) ? 0 : 1).map(site =>
      `<li><button type="button" class="management-entry" data-edit="site" data-record-id="${html(site.id)}">
        <span class="site-icon"><i class="icon building" aria-hidden="true"></i></span>
        <span><strong>${html(site.name)}</strong><small>${html(site.location)}</small></span>${chevron}</button></li>`).join("") ||
      `<li class="management-empty">${text().noSites}</li>`;
  }

  function candidate(shift: Kotova.Shift, cleaner: Kotova.Worker, selection: Set<string>) {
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

  function renderDetails(shift: Kotova.Shift | undefined) {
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

    if (ended) return;

    shiftEndTimer = window.setTimeout(() => {
      const focusWasInDetails = details.contains(document.activeElement);
      renderDetails(shift);
      if (focusWasInDetails) element("details-title").focus({ preventScroll: true });
    }, Math.min(shift.endsAt - now, 2_147_483_647));

    const form = element<HTMLFormElement>("assignment");
    const search = element<HTMLInputElement>("assignment-search");
    search.addEventListener("input", () => {
      assignmentQuery = search.value;
      filterCandidates();
    });
    search.addEventListener("keydown", event => {
      if (event.key === "Enter") event.preventDefault();
    });
    form.addEventListener("change", event => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || input.name !== "cleaner") return;
      selectedWorkerIds = workerSelection(shift);
      if (input.checked) selectedWorkerIds.add(input.value);
      else selectedWorkerIds.delete(input.value);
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
    details.querySelectorAll<HTMLElement>(".candidate").forEach(row => {
      const name = normalizeSearch(row.querySelector(".candidate-name")?.textContent ?? "", locale);
      row.hidden = !containsInOrder(name, query);
      if (!row.hidden) hasMatches = true;
    });
    element("assignment-empty").hidden = hasMatches;
  }

  function renderAssignmentState(shift: Kotova.Shift) {
    const copy = text();
    const selection = workerSelection(shift);
    const overlaps = activeWorkers(shift.worker).flatMap(person => {
      if (!selection.has(person.id)) return [];
      const conflict = state.timetable.findConflict(shift, person);
      return conflict ? [copy.conflict(person.name, conflict.site.name, formatTime(conflict))] : [];
    });
    const changed = selection.size !== shift.worker.length || shift.worker.some(person => !selection.has(person.id));
    const warning = element("conflict");
    element<HTMLButtonElement>("confirm-assignment").disabled = !changed || overlaps.length > 0;
    setText("crew-selection", copy.selectedCount(selection.size));
    warning.hidden = overlaps.length === 0;
    if (overlaps.length) setText("conflict-detail", `${overlaps.join(" ")} ${copy.adjustCrew}`);
  }

  async function saveAssignment(shift: Kotova.Shift, workerIds: readonly string[]) {
    try {
      await updateSchedule(() => {
        reloadState();
        const choices = activeWorkers(state.timetable.findShift(shift.id)?.worker);
        const crew = workerIds.map(id => choices.find(person => person.id === id)).filter(person => person !== undefined);
        const result = crew.length === workerIds.length ? state.timetable.assignCleaners(shift.id, crew) : undefined;
        const focusWasInDetails = details.contains(document.activeElement);
        if (!result?.ok) {
          render();
          if (focusWasInDetails) document.getElementById("details-title")?.focus({ preventScroll: true });
          if (result?.conflict && result.worker) {
            notify(text().conflict(result.worker.name, result.conflict.site.name, formatTime(result.conflict)));
          } else {
            notify(result?.reason === "past" ? text().shiftLocked : text().updateFailed);
          }
          return;
        }

        persistState();
        clearAssignmentDraft();
        render();
        if (focusWasInDetails) element("details-title").focus({ preventScroll: true });
        const site = shift.site.name;
        const copy = text();
        const message = crew.length ? copy.saved(crewNames(crew), site, crew.length) : copy.reopened(site);
        notifySaved(message);
      });
    } catch {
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

  function changeWeek(delta: number) {
    week = shiftDay(week, delta);
    day = shiftDay(day, delta);
    render();
  }

  element("previous-week").addEventListener("click", () => changeWeek(-7));
  element("next-week").addEventListener("click", () => changeWeek(7));

  days.addEventListener("click", event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-day]");
    if (!button?.dataset.day) return;
    day = button.dataset.day;
    render();
    days.querySelector<HTMLButtonElement>(`[data-day="${day}"]`)?.focus({ preventScroll: true });
  });

  list.addEventListener("click", event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-shift]");
    if (!button?.dataset.shift) return;
    if (selectedShiftId !== button.dataset.shift) clearAssignmentDraft();
    selectedShiftId = button.dataset.shift;
    renderBoard();
    if (window.matchMedia("(max-width: 1010px)").matches) {
      element("details-title").focus();
    } else {
      list.querySelector<HTMLButtonElement>(`[data-shift="${CSS.escape(selectedShiftId)}"]`)?.focus({ preventScroll: true });
    }
  });

  document.querySelectorAll<HTMLButtonElement>("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
      page = button.dataset.page === "management" ? "management" : "planner";
      renderBoard();
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      filter = button.dataset.filter === "open" ? "open" : "all";
      renderBoard();
    });
  });

  language.addEventListener("change", () => {
    if (language.value !== "fi" && language.value !== "en" && language.value !== "sv") return;
    locale = language.value;
    try { localStorage.setItem(languageKey, locale); } catch { storageAvailable = false; }
    notice.hidden = true;
    announcement.textContent = "";
    localizePage();
    render();
  });

  function applyTheme(preference: string | null) {
    const root = document.documentElement;
    if (preference === "light" || preference === "dark") {
      root.dataset.theme = preference;
      theme.value = preference;
    } else {
      delete root.dataset.theme;
      theme.value = "system";
    }
  }

  theme.addEventListener("change", () => {
    applyTheme(theme.value);
    try { localStorage.setItem(themeKey, theme.value); } catch { /* The choice still applies on this page. */ }
  });

  function createTextField(label: string, name: string, limit: number, value = "") {
    return `<label>${label}<input type="text" name="${name}" maxlength="${limit}" value="${html(value)}" required></label>`;
  }

  function createSearchField(label: string, name: string, required = false) {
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

  function showCreate(kind: EntryKind, id?: string) {
    const worker = id && kind === "worker" ? activeWorkers().find(person => person.id === id) : undefined;
    const site = id && kind === "site" ? activeSites().find(item => item.id === id) : undefined;
    if (id && !worker && !site) return;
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
    } else if (kind === "site") {
      setText("create-title", site ? copy.editSite : copy.newSite);
      setText("save-create", site ? copy.saveChanges : copy.saveSite);
      fields.innerHTML = `${createTextField(copy.siteName, "name", 80, site?.name)}
        ${createTextField(copy.address, "location", 120, site?.location)}
        ${createTextField(copy.workType, "type", 80, site?.details[locale].type)}
        <label>${copy.tasks}<textarea name="tasks" maxlength="240" required>${html(site?.details[locale].tasks ?? "")}</textarea></label>`;
    } else {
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
      attachSearchPicker(element("picker-worker"), [{ id: "", name: copy.unassigned }, ...activeWorkers()],
        { ...labels, placeholder: copy.searchCleaners });
    }
    createDialog.showModal();
  }

  function createError(message: string) {
    setText("create-error", message);
    element("create-error").hidden = false;
  }

  function finishCreate(message: string, editedId?: string) {
    persistState();
    createDialog.close();
    render();
    if (editedId) {
      const row = document.querySelector<HTMLElement>(`[data-record-id="${CSS.escape(editedId)}"]`);
      (row ?? element("page-title")).focus({ preventScroll: true });
    }
    notifySaved(message);
  }

  function createShift(field: (name: string) => string) {
    const copy = text();
    const site = activeSites().find(item => item.id === field("site"));
    const workerId = field("worker");
    const worker = activeWorkers().find(item => item.id === workerId);
    if (!site || (workerId && !worker)) {
      createError(copy.invalidSelection);
      return;
    }

    let shift: Kotova.Shift;
    try {
      shift = new Shift(crypto.randomUUID(), field("date"), field("start"), field("end"), site, worker ? [worker] : []);
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      createError(copy.invalidTime);
      return;
    }

    const result = state.timetable.addShift(shift);
    if (!result.ok) {
      const conflict = result.conflict;
      if (result.reason === "past") createError(copy.pastStart);
      else if (result.reason === "invalidTime") createError(copy.invalidTime);
      else if (worker && conflict) createError(`${copy.conflict(worker.name, conflict.site.name, formatTime(conflict))} ${copy.adjustShift}`);
      else createError(copy.updateFailed);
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
    const field = (name: string) => String(values.get(name) ?? "").trim();
    const copy = text();
    element("create-error").hidden = true;
    const saveButton = element<HTMLButtonElement>("save-create");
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
          } else {
            state.workers.push(new Worker(crypto.randomUUID(), name, initials));
            finishCreate(copy.workerCreated);
          }
        } else {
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
            const updatedDetails = (language: Locale) => ({
              type: type === previous.type ? site.details[language].type : type,
              tasks: tasks === previous.tasks ? site.details[language].tasks : tasks,
            });
            site.name = name;
            site.location = location;
            site.details = { fi: updatedDetails("fi"), en: updatedDetails("en"), sv: updatedDetails("sv") };
            finishCreate(copy.recordUpdated, id);
          } else {
            const details = { type, tasks };
            state.sites.push(new Site(crypto.randomUUID(), name, location, { fi: details, en: details, sv: details }));
            finishCreate(copy.siteCreated);
          }
        }
      });
    } catch {
      createError(copy.updateFailed);
    } finally {
      saveButton.disabled = false;
    }
  }

  async function deleteEntry() {
    const id = editingId;
    const kind = createKind;
    const copy = text();
    if (!id || kind === "shift" || !window.confirm(copy.deleteConfirm)) return;
    const removeButton = element<HTMLButtonElement>("delete-entry");
    const saveButton = element<HTMLButtonElement>("save-create");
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
          if (shifts.some(shift => shift.worker.some(person => person.id === id))) state.removedWorkerIds.push(id);
          else state.workers = state.workers.filter(person => person.id !== id);
        } else {
          if (!activeSites().some(site => site.id === id)) {
            createError(copy.recordMissing);
            return;
          }
          if (shifts.some(shift => shift.site.id === id)) state.removedSiteIds.push(id);
          else state.sites = state.sites.filter(site => site.id !== id);
        }
        finishCreate(copy.recordDeleted, id);
      });
    } catch {
      createError(copy.recordUpdateFailed);
    } finally {
      removeButton.disabled = false;
      saveButton.disabled = false;
    }
  }

  document.querySelectorAll<HTMLButtonElement>("[data-create]").forEach(button => {
    button.addEventListener("click", () => {
      const kind = button.dataset.create;
      if (kind === "worker" || kind === "site" || kind === "shift") showCreate(kind);
    });
  });

  element("management-page").addEventListener("click", event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-edit]");
    const kind = button?.dataset.edit;
    if (button?.dataset.recordId && (kind === "worker" || kind === "site")) showCreate(kind, button.dataset.recordId);
  });
  element("delete-entry").addEventListener("click", () => { void deleteEntry(); });
  element("cancel-create").addEventListener("click", () => createDialog.close());
  createForm.addEventListener("invalid", event => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement) || field.name !== "date" || !field.validity.rangeUnderflow) return;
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
    } catch {
      notify(text().updateFailed);
    }
  }

  dialog.addEventListener("close", () => {
    if (dialog.returnValue === "reset") void resetDemo();
  });

  window.addEventListener("storage", event => {
    if (event.key === themeKey || event.key === null) applyTheme(event.newValue);
    if (event.key === assignmentsKey || event.key === null) {
      reloadState();
      render();
    }
  });

  try { applyTheme(localStorage.getItem(themeKey)); } catch { applyTheme(null); }
  reloadState();
  localizePage();
  render();
})();
