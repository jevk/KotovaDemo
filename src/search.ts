namespace Kotova {
  export interface SearchChoice {
    id: string;
    name: string;
    location?: string;
  }

  interface SearchLabels {
    locale: Locale;
    placeholder: string;
    chooseMatch: string;
  }

  export function normalizeSearch(text: string, locale: Locale) {
    return text.trim().toLocaleLowerCase(locale).normalize("NFD").replace(/\p{M}/gu, "");
  }

  export function containsInOrder(text: string, query: string) {
    let position = 0;
    for (const character of query.replace(/\s/g, "")) {
      const index = text.indexOf(character, position);
      if (index === -1) return false;
      position = index + character.length;
    }
    return true;
  }

  export function attachSearchPicker(field: HTMLElement, choices: readonly SearchChoice[], labels: SearchLabels) {
    const input = field.querySelector<HTMLInputElement>('[role="combobox"]')!;
    const value = field.querySelector<HTMLInputElement>('input[type="hidden"]')!;
    const list = field.querySelector<HTMLElement>('[role="listbox"]')!;
    const empty = field.querySelector<HTMLElement>('[role="status"]')!;
    const normalize = (text: string) => normalizeSearch(text, labels.locale);
    const searchable = choices.map(choice => ({ choice, text: normalize(`${choice.name} ${choice.location ?? ""}`) }));
    let selected = choices.find(choice => choice.id === value.value);
    let matches: SearchChoice[] = [];
    let active = -1;

    function close() {
      list.hidden = true;
      empty.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      input.placeholder = selected?.id === "" && !input.value ? selected.name : labels.placeholder;
    }

    function choose(choice?: SearchChoice) {
      selected = choice;
      input.value = choice?.id ? choice.name : "";
      value.value = choice?.id ?? "";
      input.setCustomValidity("");
      input.removeAttribute("aria-invalid");
      close();
    }

    function setActive(index: number) {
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
      } else {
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
      if (!list.hidden) return;
      if (input.value === selected?.name) input.select();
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
      if (list.hidden) return;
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
      if (exact.length === 1) choose(exact[0]);
      else close();
    });

    input.addEventListener("keydown", event => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (list.hidden) open();
        if (!matches.length) return;
        const next = event.key === "ArrowDown" ? active + 1 : (active < 0 ? matches.length - 1 : active - 1);
        setActive(Math.min(matches.length - 1, Math.max(0, next)));
      } else if (event.key === "Enter" && !list.hidden) {
        event.preventDefault();
        const choice = matches[active] ?? (matches.length === 1 ? matches[0] : undefined);
        if (choice) choose(choice);
      } else if (event.key === "Escape" && !list.hidden) {
        event.preventDefault();
        event.stopPropagation();
        choose(selected);
      }
    });

    list.addEventListener("mousedown", event => event.preventDefault());
    list.addEventListener("click", event => {
      const option = (event.target as HTMLElement).closest<HTMLElement>('[role="option"]');
      if (option) choose(matches[Number(option.dataset.index)]);
    });

    close();
  }
}
