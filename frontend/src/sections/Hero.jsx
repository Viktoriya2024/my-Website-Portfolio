import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin } from "lucide-react";
import SmartImage from "../components/SmartImage.jsx";
import { useI18n } from "../i18n/index.jsx";
import { packages } from "../config/pricing.js";
import { images } from "../config/images.js";
import { languages } from "../i18n/languages.js";
import "./Hero.css";

export default function Hero() {
  const { t, path, price } = useI18n();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      {/* Image slot for the future hero photo (src/config/images.js → hero) */}
      <div className="hero__media">
        <SmartImage image={images.hero} variant="hero" ratio="auto" priority sizes="(max-width: 960px) 100vw, 60vw" />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow reveal">{t("hero.label")}</p>
          <h1 id="hero-title" className="hero__title reveal" style={{ "--reveal-delay": "0.05s" }}>
            {t("hero.titleBefore")}
            <span className="hero__highlight">{t("hero.titleHighlight")}</span>
            {t("hero.titleAfter")}
          </h1>
          <p className="hero__text reveal" style={{ "--reveal-delay": "0.1s" }}>
            {t("hero.text")}
          </p>
          <div className="hero__actions reveal" style={{ "--reveal-delay": "0.15s" }}>
            <Link to={`${path()}#contact`} className="btn btn--primary">
              {t("cta.quote")} <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to={`${path()}#pricing`} className="btn btn--outline">
              {t("cta.seePricing")}
            </Link>
          </div>
          <p className="hero__meta reveal" style={{ "--reveal-delay": "0.2s" }}>
            <MapPin size={18} aria-hidden="true" />
            <span>{t("hero.location")}</span>
            <span aria-hidden="true">·</span>
            <span>{languages.map((l) => l.label).join(" / ")}</span>
          </p>
        </div>

        <div className="hero__cards" role="list" aria-label={t("hero.pricingPreview")}>
          {packages.map((pkg, i) => (
            <article
              key={pkg.id}
              role="listitem"
              className={`price-preview reveal ${pkg.recommended ? "price-preview--featured" : ""}`}
              style={{ "--reveal-delay": `${0.15 + i * 0.08}s` }}
            >
              {pkg.recommended && <span className="badge">{t("common.recommended")}</span>}
              <h2 className="price-preview__name">{t(`pricing.names.${pkg.id}`)}</h2>
              <p className="price-preview__tagline">{t(`pricing.taglines.${pkg.id}`)}</p>
              <p className="price-preview__price">
                <span>{t("common.from")}</span> <strong>{price(pkg.price)}</strong>
              </p>
              <ul className="check-list check-list--sm">
                {pkg.preview.map((f) => (
                  <li key={f}>
                    <Check size={15} aria-hidden="true" />
                    {t(`pricing.features.${f}`)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
