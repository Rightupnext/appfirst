
// src/i18n/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Import translation files
import enTranslation from "../locales/en/english.json";
import zhTranslation from "../locales/zh/chinese.json";

i18n
  .use(LanguageDetector) // auto-detect browser language
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      zh: { translation: zhTranslation },
    },
    fallbackLng: "en", // default to English if language not found
    debug: false,
    interpolation: {
      escapeValue: false, // React already escapes by default
    },
  });

export default i18n;

