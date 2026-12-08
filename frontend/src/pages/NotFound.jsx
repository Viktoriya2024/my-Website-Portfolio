import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "../components/Layout.jsx";
import { useI18n } from "../i18n/index.jsx";

export default function NotFound() {
  const { t, path } = useI18n();
  return (
    <Layout titleKey="meta.notFoundTitle" noindex>
      <section className="section">
        <div className="container legal">
          <p className="eyebrow">404</p>
          <h1>{t("notFound.title")}</h1>
          <p>{t("notFound.text")}</p>
          <Link to={path()} className="btn btn--primary">
            {t("notFound.back")} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
