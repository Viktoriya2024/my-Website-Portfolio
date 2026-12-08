import { useEffect } from "react";
import { languages, localePath } from "../i18n/languages.js";
import { site } from "../config/site.js";
import { useI18n } from "../i18n/index.jsx";

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLinks(rel, entries) {
  // Replaces both the tags written at build time and earlier client-side ones
  document.head.querySelectorAll(`link[rel="${rel}"]`).forEach((el) => {
    if (rel !== "alternate" || el.hasAttribute("hreflang")) el.remove();
  });
  entries.forEach(({ href, hreflang }) => {
    const el = document.createElement("link");
    el.setAttribute("rel", rel);
    el.setAttribute("href", href);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  });
}

// Keeps <head> in sync on client-side navigation. The build also writes static
// per-language HTML with the same tags (see vite.config.js), so crawlers that
// don't run JavaScript get correct metadata too.
export default function Seo({ page = "", titleKey = "meta.title", noindex = false }) {
  const { t, lang, language } = useI18n();

  useEffect(() => {
    const title = t(titleKey);
    const description = t("meta.description");
    document.documentElement.lang = language.hreflang;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:locale", language.ogLocale);
    setMeta("name", "robots", !site.allowIndexing || noindex ? "noindex, nofollow" : "index, follow");

    if (site.siteUrl) {
      const url = site.siteUrl + localePath(lang, page);
      setMeta("property", "og:url", url);
      setLinks("canonical", [{ href: url }]);
      setLinks("alternate", [
        ...languages.map((l) => ({ href: site.siteUrl + localePath(l.code, page), hreflang: l.hreflang })),
        { href: site.siteUrl + localePath("de", page), hreflang: "x-default" },
      ]);
    }
  }, [t, lang, language, page, titleKey, noindex]);

  return null;
}
