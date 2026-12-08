import SectionHead from "../components/SectionHead.jsx";
import { useI18n } from "../i18n/index.jsx";
import { extras } from "../config/pricing.js";
import "./Extras.css";

export default function Extras() {
  const { t, price } = useI18n();

  return (
    <section className="section extras" id="extras" aria-labelledby="extras-title">
      <div className="container extras__layout">
        <SectionHead id="extras-title" label={t("extras.label")} title={t("extras.title")} text={t("extras.text")} />
        <ul className="extras__list reveal">
          {extras.map((e) => (
            <li key={e.id}>
              <span className="extras__name">{t(`extras.items.${e.id}`)}</span>
              <span className="extras__dots" aria-hidden="true" />
              <span className="extras__price">
                {t("common.from")} <strong>{price(e.price)}</strong>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
