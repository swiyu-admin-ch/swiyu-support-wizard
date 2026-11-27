import { css } from "./template.js";

export const globalStyles = new CSSStyleSheet();

globalStyles.replaceSync(css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .content {
    width: 100%;
    max-width: var(--content-max-width);
    margin: 0 auto;

    padding: 1rem;
  }
`);
