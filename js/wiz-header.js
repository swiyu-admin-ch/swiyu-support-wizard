import { BaseComponent } from "./base-component.js";

class WizHeader extends BaseComponent {
  constructor() {
    super();

    this.shadow.innerHTML = /*html*/ `
      <style>
        :host {
          --logo-dimension: 40px;
        }

        header {
          width: 100%;
          max-width: var(--content-max-width);
          margin: 0 auto;

          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;

          gap: 1rem;
          padding: 1rem;
        }
        
        img {
          width: var(--logo-dimension);
          height: var(--logo-dimension);
        }

        a {
          font-weight: bold;
          color: var(--accent);
          text-decoration: none;
        }

        select {
          background-color: var(--bg);
          color: var(--fg);
          border: 1px solid var(--accent-light);
          border-radius: var(--radius);
          padding: 0.5rem 1rem;
        }
      </style>

      <header>
        <img src="/assets/swiyu-logo.jpg" alt="swiyu logo">
        <div>
          <a href="/">swiyu</a>
        </div>
        <div>
          <select>
            <option value="de">DE</option>
            <option value="fr">FR</option>
            <option value="it">IT</option>
          </select>
        </div>
      </header>
    `;
  }
}

customElements.define("wiz-header", WizHeader);
