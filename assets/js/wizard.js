/**
 * Step navigation for the support wizard.
 *
 * The current step is stored in the URL hash (e.g. #q2_onboarding), so the
 * browser back/forward buttons work and every step can be linked directly.
 */
(() => {
  const wizard = document.querySelector("[data-wizard]");
  if (!wizard) return;

  const steps = [...wizard.querySelectorAll(".step")];
  const firstStep = steps[0];
  const nav = wizard.querySelector("[data-wizard-nav]");
  const btnBack = wizard.querySelector("[data-wizard-back]");
  const btnNext = wizard.querySelector("[data-wizard-next]");
  const languageLinks = document.querySelectorAll("[data-language-link]");

  let currentStep = null;

  function stepFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    return steps.find((step) => step.id === id) ?? firstStep;
  }

  function render() {
    const step = stepFromHash();
    const changed = step !== currentStep;
    currentStep = step;

    for (const s of steps) s.hidden = s !== step;

    btnNext.hidden = step.hasAttribute("data-result");
    btnNext.disabled = !step.querySelector("input:checked");
    btnBack.hidden = step === firstStep;

    // Keep the current step when switching the language.
    for (const link of languageLinks) link.hash = step === firstStep ? "" : step.id;

    // Move the focus to the new step so screen reader users notice the change.
    // Skip it on the initial page load to not interfere with normal page reading.
    if (changed && step !== firstStep) {
      step.querySelector("[data-step-heading]")?.focus();
    }
  }

  wizard.addEventListener("change", (event) => {
    if (event.target.matches('input[type="radio"]')) btnNext.disabled = false;
  });

  btnNext.addEventListener("click", () => {
    const checked = currentStep.querySelector("input:checked");
    if (!checked) return;

    history.pushState({ wizard: true }, "", `#${checked.dataset.next}`);
    render();
  });

  btnBack.addEventListener("click", () => {
    if (history.state?.wizard) {
      // We got here through the wizard: go back one entry in the history.
      history.back();
    } else {
      // Opened directly via a deep link: there is no previous wizard step
      // in the history, so restart the wizard instead of leaving the page.
      history.replaceState(null, "", location.pathname + location.search);
      render();
    }
  });

  window.addEventListener("popstate", render);
  window.addEventListener("hashchange", render);

  nav.hidden = false;
  render();
})();
