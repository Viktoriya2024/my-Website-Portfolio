// Supported languages. German is the default and lives at the site root.
// `path` is the URL prefix, `hreflang` / `htmlLang` follow ISO 639-1
// (Ukrainian is "uk", shown to visitors as "UA").
// Plain JS (no Vite-only APIs) so vite.config.js can import it for SEO files.

export const languages = [
  { code: "de", path: "", label: "DE", name: "Deutsch", hreflang: "de", ogLocale: "de_DE" },
  { code: "en", path: "en", label: "EN", name: "English", hreflang: "en", ogLocale: "en_US" },
  { code: "ru", path: "ru", label: "RU", name: "Русский", hreflang: "ru", ogLocale: "ru_RU" },
  { code: "uk", path: "ua", label: "UA", name: "Українська", hreflang: "uk", ogLocale: "uk_UA" },
];

export const defaultLanguage = "de";

export const pages = ["", "impressum", "datenschutz"];

export function localePath(code, page = "") {
  const lang = languages.find((l) => l.code === code) || languages[0];
  const parts = [lang.path, page].filter(Boolean);
  return "/" + parts.join("/") + (parts.length ? "/" : "");
}
