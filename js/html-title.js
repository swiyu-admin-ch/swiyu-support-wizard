import { i18n, t } from "./i18n.js";

const setHtmlTitle = () => {
  document.title = t("wizard.title");
};

i18n.addEventListener("localechange", () => {
  setHtmlTitle();
});

setHtmlTitle();
