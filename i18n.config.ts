import type { I18nConfig } from "next-i18next/proxy";

const i18nConfig: I18nConfig = {
  supportedLngs: ["en", "zh-CN"],
  fallbackLng: "en",
  defaultNS: "common",
  ns: [
    "common",
    "about",
    "blog",
    "contact",
    "friends",
    "gallery",
    "home",
    "layout",
    "nav",
    "now",
    "privacy",
    "projects",
    "wechat",
  ],
  cookieName: "selectedLanguage",
  // Development only: text edits show on refresh, without restarting the server.
  reloadOnPrerender: true,
  resourceLoader: async (language, namespace) => {
    if (namespace !== "common") {
      const translations = await import(`./src/dictionary/${language}/${namespace}.json`);
      return translations.default;
    }

    const translations = await import(`./src/dictionary/${language}.json`);
    return translations.default;
  },
};

export default i18nConfig;
