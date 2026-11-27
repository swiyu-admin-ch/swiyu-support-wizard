import { BaseComponent } from "./base-component.js";
import { html, css } from "./template.js";
import { i18n } from "./i18n.js";

class WizLanguageSelector extends BaseComponent {
  static styles = css`
    select {
      background-color: var(--bg);
      color: var(--fg);
      border: 1px solid var(--accent-light);
      border-radius: var(--radius);
      padding: 0.5rem 1rem;
    }
  `;

  constructor() {
    super();
  }

  render() {
    super.render();

    const select = this.shadow.querySelector("select");

    select.value = i18n.locale;
    select.addEventListener("change", (event) => {
      i18n.setLocale(event.target.value);
    });
  }

  getHTML() {
    return html`
      <select>
        ${i18n.availableLocales.map(
          (locale) => html`
            <option value="${locale}">${locale.toUpperCase()}</option>
          `,
        )}
      </select>
    `;
  }
}

customElements.define("wiz-language-selector", WizLanguageSelector);
