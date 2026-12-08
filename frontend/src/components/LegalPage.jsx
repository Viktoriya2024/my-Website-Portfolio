import { Link } from "react-router-dom";
import { ArrowLeft, TriangleAlert } from "lucide-react";
import Layout from "./Layout.jsx";
import { useI18n } from "../i18n/index.jsx";
import { legalComplete } from "../config/site.js";
import "./LegalPage.css";

// Shows a configured value, or a clearly highlighted gap that must be filled before production.
export function Value({ value, label }) {
  const { t } = useI18n();
  if (value) return <>{value}</>;
  return (
    <mark className="legal__missing">
      [{t("legal.missing")}: {label}]
    </mark>
  );
}

export default function LegalPage({ page, titleKey, title, children }) {
  const { t, path, lang } = useI18n();
  return (
    <Layout page={page} titleKey={titleKey} noindex>
      <section className="section">
        <article className="container legal" lang="de">
          <Link to={path()} className="text-link legal__back" lang={lang}>
            <ArrowLeft size={16} aria-hidden="true" /> {t("legal.back")}
          </Link>
          {!legalComplete && (
            <div className="legal__warning" role="note" lang={lang}>
              <TriangleAlert size={20} aria-hidden="true" />
              <p>{t("legal.draftWarning")}</p>
            </div>
          )}
          {t("legal.germanNotice") && (
            <p className="legal__notice" lang={lang}>
              {t("legal.germanNotice")}
            </p>
          )}
          <h1>{title}</h1>
          {children}
        </article>
      </section>
    </Layout>
  );
}
