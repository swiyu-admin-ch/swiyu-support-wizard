/**
 * Step navigation for the support wizard.
 *
 * The current step is stored in the URL hash (e.g. #1.2.3), so the browser
 * back/forward buttons work and every step can be linked directly.
 *
 * The steps form a tree (see _data/wizard.yml): every step except the first
 * one has exactly one parent. "Back" and the category subline follow that tree, so
 * they also work when a step was opened through a direct link.
 *
 * "Next" is never disabled (a disabled button cannot be focused and does not
 * explain itself); without a selection it shows an error message instead.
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
  const parentOf = buildParentMap();
  const languageLinks = findLanguageLinks();
  const baseTitle = document.title;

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

  /** The language links of the masthead (see _includes/masthead.html). */
  function findLanguageLinks() {
    return [...document.querySelectorAll("[data-language-link]")];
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

  /** Short labels (`breadcrumb` in _data/wizard.yml) of all selected entries leading to a step. */
  function categoryLabels(step) {
    return pathTo(step)
      .slice(1)
      .map((item) => item.dataset.breadcrumb);
  }

  /** Fills the subline "Kategorie: A > B > …" of a step. */
  function renderCategory(step) {
    const target = step.querySelector("[data-wizard-category] span");
    if (!target) return;

    const labels = categoryLabels(step);
    target.replaceChildren();
    labels.forEach((label, index) => {
      if (index > 0) {
        // Read as a pause by screen readers instead of "greater than".
        const separator = document.createElement("span");
        separator.setAttribute("aria-hidden", "true");
        separator.textContent = " > ";
        const pause = document.createElement("span");
        pause.className = "visually-hidden";
        pause.textContent = ", ";
        target.append(separator, pause);
      }
      target.append(label);
    });
  }

  /** Shows or hides the "please select an option" message of a question step. */
  function showError(step, visible) {
    const error = step.querySelector("[data-wizard-error]");
    if (!error) return;
    error.hidden = !visible;
    // Read together with the group name when the focus enters the options.
    const fieldset = step.querySelector("fieldset");
    if (visible) fieldset.setAttribute("aria-describedby", error.id);
    else fieldset.removeAttribute("aria-describedby");
  }

  function render() {
    const step = stepFromHash();
    const isInitialRender = currentStep === null;
    const changed = step !== currentStep;
    currentStep = step;

    for (const s of steps) s.hidden = s !== step;

    btnNext.hidden = step.hasAttribute("data-result");
    btnBack.hidden = step === firstStep;

    renderCategory(step);

    // Every step gets its own page title (browser history, screen readers).
    document.title =
      step === firstStep ? baseTitle : `${categoryLabels(step).join(" > ")} – ${baseTitle}`;

    // Keep the current step when switching the language.
    for (const link of languageLinks) link.hash = step === firstStep ? "" : step.id;

    // Move the focus to the new step so screen reader users notice the change.
    // Skip it on the initial page load to not interfere with normal page reading.
    if (changed && !isInitialRender) {
      step.querySelector("[data-step-heading]")?.focus();
    }
  }

  wizard.addEventListener("change", (event) => {
    if (event.target.matches('input[type="radio"]')) showError(currentStep, false);
  });

  btnNext.addEventListener("click", () => {
    const checked = currentStep.querySelector("input:checked");
    if (!checked) {
      showError(currentStep, true);
      currentStep.querySelector('input[type="radio"]')?.focus();
      return;
    }
    const next = stepsById.get(checked.value);
    if (next) goTo(next);
  });

  btnBack.addEventListener("click", () => {
    const parent = stepsById.get(parentOf.get(currentStep.id)) ?? firstStep;

    if (history.state?.wizard && history.state.from === parent.id) {
      // We came from the parent step: going back in the history keeps the
      // browser's back/forward buttons consistent.
      history.back();
    } else {
      // Opened through a direct link: go up in the tree.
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
