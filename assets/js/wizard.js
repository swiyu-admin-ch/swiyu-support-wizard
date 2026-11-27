/**
 * Step navigation for the support wizard.
 *
 * The current step is stored in the URL hash (e.g. #1.2.3), so the browser
 * back/forward buttons work and every step can be linked directly.
 *
 * The steps form a tree (see _data/wizard.yml): every step except the first
 * one has exactly one parent. "Back" and the breadcrumb follow that tree, so
 * they also work when a step was opened through a direct link.
 */
(() => {
  const wizard = document.querySelector("[data-wizard]");
  if (!wizard) return;

  const steps = [...wizard.querySelectorAll(".step")];
  const stepsById = new Map(steps.map((step) => [step.id, step]));
  const firstStep = steps[0];
  const nav = wizard.querySelector("[data-wizard-nav]");
  const btnBack = wizard.querySelector("[data-wizard-back]");
  const btnNext = wizard.querySelector("[data-wizard-next]");
  const breadcrumbs = wizard.querySelector("[data-wizard-breadcrumbs]");
  const startLabel = wizard.querySelector("[data-wizard-start-label]").content.textContent.trim();
  const parentOf = buildParentMap();
  const languageLinks = findLanguageLinks();

  let currentStep = null;

  /** Maps every step id to the id of the step containing the option leading to it. */
  function buildParentMap() {
    const parents = new Map();
    for (const input of wizard.querySelectorAll('.step input[type="radio"]')) {
      parents.set(input.value, input.closest(".step").id);
    }
    return parents;
  }

  /** Returns the path from the first step to the given step (both included). */
  function pathTo(step) {
    const path = [step];
    let id = parentOf.get(step.id);
    while (id && stepsById.has(id)) {
      path.unshift(stepsById.get(id));
      id = parentOf.get(id);
    }
    return path;
  }

  /**
   * The language links (DE, EN, …) are regular entries of the theme's
   * masthead navigation (_data/navigation.yml), e.g. "/swiyu-support-wizard/de/".
   * Mark the active one and set the language attributes for screen readers.
   */
  function findLanguageLinks() {
    const languages = wizard.dataset.languages.split(" ");
    const links = [];

    for (const link of document.querySelectorAll(".masthead a")) {
      if (link.origin !== location.origin) continue;

      const lang = link.pathname.match(/\/([a-z]{2})\/$/)?.[1];
      if (!languages.includes(lang)) continue;

      link.lang = lang;
      link.hreflang = lang;
      if (lang === wizard.dataset.lang) link.setAttribute("aria-current", "true");
      links.push(link);
    }

    return links;
  }

  function stepFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    return stepsById.get(id) ?? firstStep;
  }

  function hashFor(step) {
    return step === firstStep ? location.pathname + location.search : `#${step.id}`;
  }

  /** Navigates to a step and adds an entry to the browser history. */
  function goTo(step) {
    history.pushState({ wizard: true, from: currentStep.id }, "", hashFor(step));
    render();
  }

  function renderBreadcrumbs(step) {
    const list = breadcrumbs.querySelector("ol");
    list.replaceChildren();

    const path = pathTo(step);
    breadcrumbs.hidden = path.length < 2;

    path.forEach((item, index) => {
      const li = document.createElement("li");
      const label = index === 0 ? startLabel : item.dataset.breadcrumb;

      if (index > 0) {
        const separator = document.createElement("span");
        separator.className = "sep";
        separator.setAttribute("aria-hidden", "true");
        separator.textContent = " / ";
        li.append(separator);
      }

      if (item === step) {
        const current = document.createElement("span");
        current.className = "current";
        current.setAttribute("aria-current", "step");
        current.textContent = label;
        li.append(current);
      } else {
        const link = document.createElement("a");
        link.href = hashFor(item);
        link.textContent = label;
        link.addEventListener("click", (event) => {
          event.preventDefault();
          goTo(item);
        });
        li.append(link);
      }

      list.append(li);
    });
  }

  function render() {
    const step = stepFromHash();
    const isInitialRender = currentStep === null;
    const changed = step !== currentStep;
    currentStep = step;

    for (const s of steps) s.hidden = s !== step;

    btnNext.hidden = step.hasAttribute("data-result");
    btnNext.disabled = !step.querySelector("input:checked");
    btnBack.hidden = step === firstStep;

    renderBreadcrumbs(step);

    // Keep the current step when switching the language.
    for (const link of languageLinks) link.hash = step === firstStep ? "" : step.id;

    // Move the focus to the new step so screen reader users notice the change.
    // Skip it on the initial page load to not interfere with normal page reading.
    if (changed && !isInitialRender) {
      step.querySelector("[data-step-heading]")?.focus();
    }
  }

  wizard.addEventListener("change", (event) => {
    if (event.target.matches('input[type="radio"]')) btnNext.disabled = false;
  });

  btnNext.addEventListener("click", () => {
    const checked = currentStep.querySelector("input:checked");
    const next = checked && stepsById.get(checked.value);
    if (next) goTo(next);
  });

  btnBack.addEventListener("click", () => {
    const parent = stepsById.get(parentOf.get(currentStep.id)) ?? firstStep;

    if (history.state?.wizard && history.state.from === parent.id) {
      // We came from the parent step: going back in the history keeps the
      // browser's back/forward buttons consistent.
      history.back();
    } else {
      // Opened through a direct link or the breadcrumb: go up in the tree.
      goTo(parent);
    }
  });

  window.addEventListener("popstate", render);
  window.addEventListener("hashchange", () => {
    render();

    // When going back/forward in the history, the browser moves the focus to
    // the body while jumping to the anchor — after render() already set it.
    if (document.activeElement === document.body) {
      currentStep.querySelector("[data-step-heading]")?.focus();
    }
  });

  nav.hidden = false;
  render();
})();
