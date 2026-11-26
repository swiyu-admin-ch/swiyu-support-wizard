import { globalStyles } from "./global-styles.js";

export class BaseComponent extends HTMLElement {
  shadow;

  constructor() {
    super();

    this.shadow = this.attachShadow({ mode: "closed" });
    this.shadow.adoptedStyleSheets = [globalStyles];
  }
}
