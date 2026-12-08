/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo } from "react";
import { languages, defaultLanguage, localePath } from "./languages.js";
import { dictionaries } from "./dictionaries.js";

const intlLocales = { de: "de-DE", en: "en-GB", ru: "ru-RU", uk: "uk-UA" };

function lookup(dict, key) {
  return key.split(".").reduce((node, part) => (node == null ? undefined : node[part]), dict);
}

function interpolate(value, vars) {
  if (typeof value !== "string" || !vars) return value;
  return value.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

export function createTranslator(lang) {
  const dict = dictionaries[lang] || dictionaries[defaultLanguage];
  const fallback = dictionaries.en;
  const priceFormat = new Intl.NumberFormat(intlLocales[lang] || "de-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

  const t = (key, vars) => {
    let value = lookup(dict, key);
    if (value === undefined) value = lookup(fallback, key);
    if (value === undefined) {
      if (import.meta.env?.DEV) console.warn(`[i18n] Missing key "${key}" for "${lang}"`);
      return key;
    }
    return interpolate(value, vars);
  };

  // Resolve a config value that is either a plain string or { de, en, ru, uk }.
  const tx = (value) => {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] ?? value.en ?? value[defaultLanguage] ?? "";
  };

  return {
    lang,
    language: languages.find((l) => l.code === lang) || languages[0],
    t,
    tx,
    price: (amount) => priceFormat.format(amount),
    path: (page = "") => localePath(lang, page),
  };
}

const I18nContext = createContext(createTranslator(defaultLanguage));

export function I18nProvider({ lang, children }) {
  const value = useMemo(() => createTranslator(lang), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
