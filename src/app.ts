(() => {
  const { demoFirstDay: firstDay, restoreDemoState, takeSnapshot, Worker, Site, Shift } = Kotova;
  const assignmentsKey = "kotova-demo-assignments-v1";
  const languageKey = "kotova-demo-language-v1";
  const themeKey = "kotova-demo-theme-v1";
  const demoShiftId = "mon-riverside";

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
  let view: "all" | "open" | "management" = "all";
  let selectedShiftId: string | undefined = demoShiftId;
  let selectedWorker: Kotova.Worker | undefined;
  let noticeTimer: number | undefined;
  type EntryKind = "worker" | "site" | "shift";
  let createKind: EntryKind = "shift";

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

  function isOpen(shift: Kotova.Shift) { return shift.worker === null; }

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

  function shiftRow(shift: Kotova.Shift) {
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
    document.querySelectorAll<HTMLElement>("[data-view]").forEach(button => {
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
    if (selectedShiftId !== selected?.id) selectedWorker = undefined;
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
    element("managed-workers").innerHTML = state.workers.map(cleaner =>
      `<li>${avatar(cleaner)}<strong>${html(cleaner.name)}</strong></li>`).join("");
    element("managed-sites").innerHTML = state.sites.map(site =>
      `<li><span class="site-icon"><i class="icon building" aria-hidden="true"></i></span>
        <div><strong>${html(site.name)}</strong><p>${html(site.location)}</p></div></li>`).join("");
  }

  function candidate(shift: Kotova.Shift, cleaner: Kotova.Worker) {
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

  function renderDetails(shift: Kotova.Shift | undefined) {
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

    const form = element<HTMLFormElement>("assignment");
    form.addEventListener("change", () => {
      const worker = new FormData(form).get("cleaner");
      selectedWorker = state.workers.find(person => person.id === worker);
      renderAssignmentState(shift);
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (selectedWorker) void saveAssignment(shift, selectedWorker);
    });
    document.getElementById("remove-assignment")?.addEventListener("click", () => {
      void saveAssignment(shift, null);
    });
    renderAssignmentState(shift);
  }

  function renderAssignmentState(shift: Kotova.Shift) {
    const copy = text();
    const cleaner = selectedWorker;
    const currentWorker = shift.worker;
    const conflict = cleaner && state.timetable.findConflict(shift, cleaner);
    const warning = element("conflict");
    element<HTMLButtonElement>("confirm-assignment").disabled = !cleaner || !!conflict || currentWorker?.id === cleaner.id;

    if (!cleaner || !conflict) {
      warning.hidden = true;
      return;
    }
    const hasAlternative = state.workers.some(person => person.id !== currentWorker?.id && !state.timetable.findConflict(shift, person));
    warning.hidden = false;
    setText("conflict-detail", `${copy.conflict(cleaner.name, conflict.site.name, formatTime(conflict))} ${hasAlternative ? copy.chooseAnother : copy.noAlternatives}`);
  }

  async function saveAssignment(shift: Kotova.Shift, worker: Kotova.Worker | null) {
    try {
      await updateSchedule(() => {
        reloadState();
        const currentWorker = worker ? state.workers.find(person => person.id === worker.id) : null;
        const result = currentWorker === undefined ? undefined : state.timetable.assignCleaner(shift.id, currentWorker);
        const focusWasInDetails = details.contains(document.activeElement);
        if (!result?.ok) {
          render();
          if (focusWasInDetails) document.getElementById("details-title")?.focus({ preventScroll: true });
          if (result?.conflict && worker) {
            notify(text().conflict(worker.name, result.conflict.site.name, formatTime(result.conflict)));
          } else notify(text().updateFailed);
          return;
        }

        persistState();
        selectedWorker = undefined;
        render();
        if (focusWasInDetails) element("details-title").focus({ preventScroll: true });
        const site = shift.site.name;
        const copy = text();
        const message = worker ? copy.saved(worker.name, site) : copy.reopened(site);
        notifySaved(message);
      });
    } catch {
      notify(text().updateFailed);
    }
  }

  function render() {
    if (selectedWorker && !state.workers.some(person => person.id === selectedWorker?.id)) selectedWorker = undefined;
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
    if (selectedShiftId !== button.dataset.shift) selectedWorker = undefined;
    selectedShiftId = button.dataset.shift;
    renderBoard();
    if (window.matchMedia("(max-width: 1010px)").matches) {
      element("details-title").focus();
    } else {
      list.querySelector<HTMLButtonElement>(`[data-shift="${CSS.escape(selectedShiftId)}"]`)?.focus({ preventScroll: true });
    }
  });

  document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach(button => {
    button.addEventListener("click", () => {
      const value = button.dataset.view;
      view = value === "open" || value === "management" ? value : "all";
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

  function createTextField(label: string, name: string, limit: number) {
    return `<label>${label}<input type="text" name="${name}" maxlength="${limit}" required></label>`;
  }

  function createSelectField(label: string, name: string, placeholder: string, items: ReadonlyArray<{ id: string; name: string }>, required = false) {
    return `<div class="create-select"><label for="create-${name}">${label}</label><span class="select-field">
      <select id="create-${name}" name="${name}" ${required ? "required" : ""}>
        <option value="">${placeholder}</option>
        ${items.map(item => `<option value="${html(item.id)}">${html(item.name)}</option>`).join("")}
      </select>
      <i class="icon chevron down" aria-hidden="true"></i>
    </span></div>`;
  }

  function showCreate(kind: EntryKind) {
    createKind = kind;
    const copy = text();
    const fields = element("create-fields");
    element("create-error").hidden = true;
    if (kind === "worker") {
      setText("create-title", copy.newWorker);
      setText("save-create", copy.saveWorker);
      fields.innerHTML = createTextField(copy.workerName, "name", 80);
    } else if (kind === "site") {
      setText("create-title", copy.newSite);
      setText("save-create", copy.saveSite);
      fields.innerHTML = `${createTextField(copy.siteName, "name", 80)}
        ${createTextField(copy.address, "location", 120)}
        ${createTextField(copy.workType, "type", 80)}
        <label>${copy.tasks}<textarea name="tasks" maxlength="240" required></textarea></label>`;
    } else {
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

  function createError(message: string) {
    setText("create-error", message);
    element("create-error").hidden = false;
  }

  function finishCreate(message: string) {
    persistState();
    createDialog.close();
    render();
    notifySaved(message);
  }

  function createShift(field: (name: string) => string) {
    const copy = text();
    const site = state.sites.find(item => item.id === field("site"));
    const workerId = field("worker");
    const worker = state.workers.find(item => item.id === workerId);
    if (!site || (workerId && !worker)) {
      createError(copy.invalidSelection);
      return;
    }

    let shift: Kotova.Shift;
    try {
      shift = new Shift(crypto.randomUUID(), field("date"), field("start"), field("end"), site, worker);
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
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
          const parts = name.split(/\s+/);
          const initials = (parts.length === 1 ? parts : [parts[0], parts[parts.length - 1]])
            .map(part => Array.from(part)[0]).join("").toLocaleUpperCase(locale);
          state.workers.push(new Worker(crypto.randomUUID(), name, initials));
          finishCreate(copy.workerCreated);
        } else {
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
    } catch {
      createError(copy.updateFailed);
    } finally {
      saveButton.disabled = false;
    }
  }

  document.querySelectorAll<HTMLButtonElement>("[data-create]").forEach(button => {
    button.addEventListener("click", () => {
      const kind = button.dataset.create;
      if (kind === "worker" || kind === "site" || kind === "shift") showCreate(kind);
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
