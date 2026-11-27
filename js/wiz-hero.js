import { BaseComponent } from "./base-component.js";
import { html, css } from "./template.js";
import { t } from "./i18n.js";

class WizHero extends BaseComponent {
  static styles = css`
    section {
      background: linear-gradient(90deg, #92283e, #e10870, #c0222a);
      color: #ffffff;
      padding: 3rem 0;
    }

    h2 {
      font-size: 1rem;
      font-weight: normal;
    }
  `;

  constructor() {
    super();
  }

  getHTML() {
    return html`
      <section>
        <div class="content">
          <h1>${t("wizard.hero.title")}</h1>
          <h2>${t("wizard.hero.subtitle")}</h2>
        </div>
      </section>
    `;
  }
}

customElements.define("wiz-hero", WizHero);
