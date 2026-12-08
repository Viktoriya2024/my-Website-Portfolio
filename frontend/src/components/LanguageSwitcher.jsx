import { Link, useLocation } from "react-router-dom";
import { languages, localePath } from "../i18n/languages.js";
import { useI18n } from "../i18n/index.jsx";

// Links to the same page in another language (keeps the #section).
export default function LanguageSwitcher({ page = "", className = "", onNavigate }) {
  const { lang, t } = useI18n();
  const { hash } = useLocation();

  return (
    <nav className={`lang-switch ${className}`} aria-label={t("nav.language")}>
      <ul>
        {languages.map((l) => (
          <li key={l.code}>
            <Link
              to={localePath(l.code, page) + hash}
              hrefLang={l.hreflang}
              lang={l.hreflang}
              aria-current={l.code === lang ? "true" : undefined}
              title={l.name}
              onClick={onNavigate}
            >
              <span aria-hidden="true">{l.label}</span>
              <span className="visually-hidden">{l.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
