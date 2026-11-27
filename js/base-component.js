import { html, css } from "./template.js";
import { globalStyles } from "./global-styles.js";
import { i18n } from "./i18n.js";

export class BaseComponent extends HTMLElement {
  static styles = css``;
  shadow;

  constructor() {
    super();

    this.shadow = this.attachShadow({ mode: "closed" });
    this.shadow.adoptedStyleSheets = [globalStyles];
  }

  #onLocaleChange = () => {
    this.render();
  };

  connectedCallback() {
    i18n.addEventListener("localechange", this.#onLocaleChange);
    this.render();
  }

  disconnectedCallback() {
    i18n.removeEventListener("localechange", this.#onLocaleChange);
  }

  render() {
    this.shadow.innerHTML = html`
      <style>
        ${this.constructor.styles}
      </style>
      ${this.getHTML()}
    `;
  }

  getHTML() {
    return html``;
  }
}
