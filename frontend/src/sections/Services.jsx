import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Icon from "../components/Icon.jsx";
import SmartImage from "../components/SmartImage.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { useI18n } from "../i18n/index.jsx";
import { services } from "../config/pricing.js";
import "./Services.css";

export default function Services() {
  const { t, path, price } = useI18n();

  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container services__layout">
        <SectionHead id="services-title" label={t("services.label")} title={t("services.title")} />
        <ul className="services__grid">
          {services.map((s, i) => (
            <li key={s.id} className="service-card card reveal" style={{ "--reveal-delay": `${(i % 3) * 0.06}s` }}>
              {s.image && (
                <SmartImage image={{ src: s.image, alt: "" }} ratio="16 / 9" className="service-card__image" />
              )}
              <span className="icon-badge">
                <Icon name={s.icon} />
              </span>
              <h3>{t(`services.items.${s.id}.title`)}</h3>
              <p>{t(`services.items.${s.id}.text`)}</p>
              <div className="service-card__footer">
                <p className="service-card__price">
                  {t("common.from")} <strong>{price(s.price)}</strong>
                  {s.monthly && t("common.perMonth")}
                </p>
                {s.link && (
                  <Link
                    to={`${path()}${s.link}`}
                    className="service-card__link"
                    aria-label={`${t("services.learnMore")}: ${t(`services.items.${s.id}.title`)}`}
                  >
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
