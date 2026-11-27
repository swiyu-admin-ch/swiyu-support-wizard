import { BaseComponent } from "./base-component.js";
import { html, css } from "./template.js";

class WizHeader extends BaseComponent {
  static styles = css`
    :host {
      --logo-dimension: 40px;
    }

    .content {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;

      gap: 1rem;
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
  `;

  constructor() {
    super();
  }

  getHTML() {
    return html`
      <header>
        <div class="content">
          <img src="/assets/swiyu-logo.jpg" alt="swiyu logo" />
          <div>
            <a href="/">swiyu</a>
          </div>
          <div>
            <wiz-language-selector></wiz-language-selector>
          </div>
        </div>
      </header>
    `;
  }
}

customElements.define("wiz-header", WizHeader);
