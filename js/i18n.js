import de from "../assets/i18n/de.json" with { type: "json" };
import en from "../assets/i18n/en.json" with { type: "json" };

class I18nService extends EventTarget {
  #locale = "de";
  #fallbackLocale = "de";
  #translations = { de, en };

  get availableLocales() {
    return Object.keys(this.#translations);
  }

  get locale() {
    return this.#locale;
  }

  setLocale(locale) {
    if (!Object.hasOwn(this.#translations, locale)) {
      this.#locale = this.#fallbackLocale;
    }

    if (this.#locale === locale) return;

    this.#locale = locale;

    document.documentElement.lang = locale;

    this.dispatchEvent(
      new CustomEvent("localechange", {
        detail: { locale },
      }),
    );
  }

  translate(key) {
    return this.#translations[this.#locale][key] ?? key;
  }
}

export const i18n = new I18nService();
export const t = (key) => i18n.translate(key);
