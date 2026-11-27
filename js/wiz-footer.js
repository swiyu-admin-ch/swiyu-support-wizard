import { BaseComponent } from "./base-component.js";
import { html, css } from "./template.js";
import { t } from "./i18n.js";

class WizFooter extends BaseComponent {
  static styles = css`
    footer {
      background-color: var(--bg-light);
      font-size: 0.75rem;
    }

    a {
      text-decoration: none;
      color: var(--accent);
      &:hover {
        text-decoration: underline;
      }
    }

    .feedback {
      text-transform: uppercase;
      font-weight: bold;

      & a {
        display: inline-grid;
        align-items: center;
        grid-template-columns: auto 1fr;
        gap: 0.25rem;
      }

      & svg {
        width: 0.75rem;
        height: 0.75rem;
      }
    }

    p {
      margin: 0;
    }
  `;

  constructor() {
    super();
  }

  getHTML() {
    return html`
      <footer>
        <div class="content">
          <p class="feedback">
            <a
              href="https://github.com/swiyu-admin-ch/swiyu-support-wizard"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656c0-.781.281-1.625.75-2.188c-.203-.515-.172-1.609.063-2.062c.625-.078 1.468.25 1.968.703c.594-.187 1.219-.281 1.985-.281c.765 0 1.39.094 1.953.265c.484-.437 1.344-.765 1.969-.687c.218.422.25 1.515.046 2.047c.5.593.766 1.39.766 2.203c0 1.922-1.453 3.375-3.547 3.64c.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03C16 3.61 12.406 0 7.984 0C3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156c-1.031 0-1.64-.562-2.078-1.609c-.172-.422-.36-.672-.719-.719c-.187-.015-.25-.093-.25-.187c0-.188.313-.328.625-.328c.453 0 .844.281 1.25.86c.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656"
                />
              </svg>
              Feedback and Contributions</a
            >
          </p>
          <p class="copy">
            <a
              href="${t("wizard.footer.termsAndConditions")}"
              target="_blank"
              rel="noopener noreferrer"
              >© 2026 Swiss Confederation</a
            >
          </p>
        </div>
      </footer>
    `;
  }
}

customElements.define("wiz-footer", WizFooter);
