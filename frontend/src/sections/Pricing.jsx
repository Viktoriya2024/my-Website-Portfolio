import { Link } from "react-router-dom";
import { ArrowRight, Check, Info } from "lucide-react";
import SectionHead from "../components/SectionHead.jsx";
import { useI18n } from "../i18n/index.jsx";
import { packages, maintenance } from "../config/pricing.js";
import "./Pricing.css";

export default function Pricing({ onChoose }) {
  const { t, path, price } = useI18n();
  const plans = [...packages, maintenance];

  return (
    <section className="section section--alt pricing" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <SectionHead
          center
          id="pricing-title"
          label={t("pricing.label")}
          title={t("pricing.title")}
          text={t("pricing.text")}
        />

        <ul className="pricing__grid">
          {plans.map((plan, i) => (
            <li
              key={plan.id}
              className={`plan card reveal ${plan.recommended ? "plan--featured" : ""} ${plan.monthly ? "plan--monthly" : ""}`}
              style={{ "--reveal-delay": `${i * 0.06}s` }}
            >
              {plan.recommended && <span className="badge">{t("common.recommended")}</span>}
              <h3 className="plan__name">{t(`pricing.names.${plan.id}`)}</h3>
              <p className="plan__tagline">{t(`pricing.taglines.${plan.id}`)}</p>
              <p className="plan__price">
                <strong>{price(plan.price)}</strong>
                {plan.monthly && <span>{t("common.perMonth")}</span>}
              </p>
              <ul className="check-list plan__features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <Check size={16} aria-hidden="true" />
                    {t(`pricing.features.${f}`)}
                  </li>
                ))}
              </ul>
              <Link
                to={`${path()}#contact`}
                className={`btn btn--block ${plan.recommended ? "btn--primary" : "btn--outline"}`}
                onClick={() => onChoose?.(plan.id)}
              >
                {t(`pricing.choose.${plan.id}`)} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="pricing__note reveal">
          <span className="icon-badge" aria-hidden="true">
            <Info size={20} />
          </span>
          <div>
            <h3>{t("pricing.noteTitle")}</h3>
            <p>{t("pricing.note")}</p>
            <p>{t("pricing.deliveryNote")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
