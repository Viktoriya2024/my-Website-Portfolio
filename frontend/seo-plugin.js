// Build-time SEO: writes a static HTML file per language/page with correct
// <title>, description, canonical, hreflang and Open Graph tags, plus
// sitemap.xml and robots.txt. Runs only on `vite build`.
//
// Environment (set in your hosting provider, see README):
//   VITE_SITE_URL        production origin, e.g. https://www.example.de
//   VITE_ALLOW_INDEXING  "true" to allow search engines (production only)

import fs from "node:fs";
import path from "node:path";
import { languages, pages, localePath } from "./src/i18n/languages.js";
import { dictionaries } from "./src/i18n/dictionaries.js";

const titleKeys = { "": "title", impressum: "impressumTitle", datenschutz: "datenschutzTitle" };

const escape = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default function seoPlugin(env) {
  const siteUrl = (env.VITE_SITE_URL || "").replace(/\/$/, "");
  const allowIndexing = env.VITE_ALLOW_INDEXING === "true" && Boolean(siteUrl);
  let outDir = "dist";

  return {
    name: "vixdev-seo",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

      for (const lang of languages) {
        const dict = dictionaries[lang.code];
        for (const page of pages) {
          const isLegal = page !== "";
          const title = dict.meta[titleKeys[page]];
          const description = dict.meta.description;
          const robots = allowIndexing && !isLegal ? "index, follow" : "noindex, nofollow";
          const tags = [
            `<title>${escape(title)}</title>`,
            `<meta name="description" content="${escape(description)}" />`,
            `<meta name="robots" content="${robots}" />`,
            `<meta property="og:type" content="website" />`,
            `<meta property="og:site_name" content="VixDev Digital Studio" />`,
            `<meta property="og:title" content="${escape(title)}" />`,
            `<meta property="og:description" content="${escape(description)}" />`,
            `<meta property="og:locale" content="${lang.ogLocale}" />`,
            `<meta name="twitter:card" content="summary" />`,
          ];
          if (siteUrl) {
            const url = siteUrl + localePath(lang.code, page);
            tags.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`);
            for (const alt of languages) {
              tags.push(
                `<link rel="alternate" hreflang="${alt.hreflang}" href="${siteUrl + localePath(alt.code, page)}" />`,
              );
            }
            tags.push(`<link rel="alternate" hreflang="x-default" href="${siteUrl + localePath("de", page)}" />`);
          }

          const html = template
            .replace(/<html lang="[^"]*">/, `<html lang="${lang.hreflang}">`)
            .replace(/<!--seo:start-->[\s\S]*<!--seo:end-->/, tags.join("\n    "));
          const file = path.join(outDir, localePath(lang.code, page), "index.html");
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, html);
        }
      }

      // robots.txt: block everything unless indexing is explicitly enabled
      const robots = allowIndexing
        ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
        : "User-agent: *\nDisallow: /\n";
      fs.writeFileSync(path.join(outDir, "robots.txt"), robots);

      // sitemap.xml with hreflang alternates (only when the domain is configured)
      if (siteUrl) {
        const urls = languages.flatMap((lang) =>
          [""].map((page) => {
            const alternates = languages
              .map(
                (alt) =>
                  `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${siteUrl + localePath(alt.code, page)}"/>`,
              )
              .join("\n");
            return `  <url>\n    <loc>${siteUrl + localePath(lang.code, page)}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/"/>\n  </url>`;
          }),
        );
        fs.writeFileSync(
          path.join(outDir, "sitemap.xml"),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
        );
      }
    },
  };
}
