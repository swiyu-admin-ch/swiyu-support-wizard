import { BaseComponent } from "./base-component.js";

class WizHero extends BaseComponent {
  constructor() {
    super();

    this.shadow.innerHTML = /*html*/ `
      <style>
        section {
          background: linear-gradient(90deg, #92283e, #e10870, #c0222a);
          color: #ffffff;
          padding: 4rem 0;
        }

        div {
          width: 100%;
          max-width: var(--content-max-width);
          margin: 0 auto;

          padding: 1rem;
        }

        h2 {
          font-size: 1.5rem;
          font-weight: normal;
        }
      </style>

      <section>
        <div>
          <h1>swiyu Support Form for Organizations</h1>
          <h2>
            To help you find the right answers, please select a topic first.
            You'll then see relevant information and, if needed, have the option
            to access the support form.
          </h2>
        </div>
      </section>
    `;
  }
}

customElements.define("wiz-hero", WizHero);
