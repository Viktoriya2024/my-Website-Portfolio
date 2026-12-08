import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SmartImage from "../components/SmartImage.jsx";
import { useI18n } from "../i18n/index.jsx";
import { images } from "../config/images.js";
import "./About.css";

export default function About() {
  const { t, path } = useI18n();

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__panel reveal">
          <div className="about__portrait">
            <SmartImage
              image={images.founder}
              ratio="1 / 1"
              variant="portrait"
              label={images.founder.src ? undefined : t("about.portraitPlaceholder")}
              sizes="(max-width: 860px) 280px, 360px"
            />
          </div>
          <div className="about__content">
            <p className="eyebrow">{t("about.label")}</p>
            <h2 id="about-title">{t("about.title")}</h2>
            <p className="about__lead">{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
            <Link to={`${path()}#contact`} className="btn btn--dark">
              {t("about.cta")} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
