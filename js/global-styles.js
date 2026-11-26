export const globalStyles = new CSSStyleSheet();

globalStyles.replaceSync(/*css*/ `
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`);
