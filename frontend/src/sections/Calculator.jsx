import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionHead from "../components/SectionHead.jsx";
import { useI18n } from "../i18n/index.jsx";
import { packages, calculatorPrices } from "../config/pricing.js";
import { calculateEstimate, defaultSelection } from "../lib/calculator.js";
import "./Calculator.css";

const addons = [
  { id: "seoAudit", priceKey: "seoAudit" },
  { id: "googleBusiness", priceKey: "googleBusiness" },
  { id: "chatbot", priceKey: "chatbot" },
  { id: "maintenance", priceKey: "maintenance", monthly: true },
];

export default function Calculator({ onRequestQuote }) {
  const { t, price } = useI18n();
  const [selection, setSelection] = useState(defaultSelection);
  const estimate = useMemo(() => calculateEstimate(selection), [selection]);

  const update = (patch) => setSelection((s) => ({ ...s, ...patch }));

  const itemLabel = (item) => {
    if (item.id.startsWith("package:")) {
      const id = item.id.split(":")[1];
      return `${t("calculator.package")}: ${t(`pricing.names.${id}`)}`;
    }
    if (item.id === "extraLanguage") return t("calculator.extraLanguage", { qty: item.qty });
    return t(`calculator.${item.id}`);
  };

  const requestQuote = () => {
    const lines = [
      `${t("calculator.prefillTitle")}:`,
      ...estimate.oneTime.map((i) => `• ${itemLabel(i)} – ${price(i.amount)}`),
      ...estimate.monthly.map((i) => `• ${itemLabel(i)} – ${price(i.amount)}${t("common.perMonth")}`),
      `• ${t("calculator.languages")}: ${estimate.languages}`,
      `${t("calculator.oneTime")}: ${price(estimate.oneTimeTotal)}`,
      estimate.monthlyTotal ? `${t("calculator.monthly")}: ${price(estimate.monthlyTotal)}${t("common.perMonth")}` : "",
    ].filter(Boolean);
    onRequestQuote?.({
      service: estimate.packageId ? "web" : selection.seoAudit ? "seo" : selection.chatbot ? "ai" : "other",
      summary: lines.join("\n"),
    });
  };

  const nothing = estimate.oneTime.length === 0 && estimate.monthly.length === 0;

  return (
    <section className="section section--alt calculator" id="calculator" aria-labelledby="calculator-title">
      <div className="container">
        <SectionHead
          id="calculator-title"
          label={t("calculator.label")}
          title={t("calculator.title")}
          text={t("calculator.text")}
        />

        <div className="calculator__layout">
          <form className="calculator__options card reveal" onSubmit={(e) => e.preventDefault()}>
            <fieldset>
              <legend>{t("calculator.package")}</legend>
              <div className="choice-grid">
                {[{ id: "none" }, ...packages].map((pkg) => (
                  <label key={pkg.id} className="choice">
                    <input
                      type="radio"
                      name="package"
                      value={pkg.id}
                      checked={selection.packageId === pkg.id}
                      onChange={() => update({ packageId: pkg.id })}
                    />
                    <span className="choice__body">
                      <span className="choice__title">
                        {pkg.id === "none" ? t("calculator.none") : t(`pricing.names.${pkg.id}`)}
                      </span>
                      <span className="choice__price">{pkg.price ? price(pkg.price) : "–"}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>{t("calculator.languages")}</legend>
              <div className="segmented">
                {Array.from({ length: calculatorPrices.maxLanguages }, (_, i) => i + 1).map((n) => (
                  <label key={n} className="segmented__item">
                    <input
                      type="radio"
                      name="languages"
                      value={n}
                      checked={selection.languages === n}
                      onChange={() => update({ languages: n })}
                    />
                    <span>
                      <span aria-hidden="true">{n}</span>
                      <span className="visually-hidden">{t("calculator.languagesOption", { count: n })}</span>
                    </span>
                  </label>
                ))}
              </div>
              <p className="calculator__hint">
                {t("calculator.languagesHint", { count: estimate.includedLanguages })} ·{" "}
                {t("extras.items.extraLanguage")}: {price(calculatorPrices.extraLanguage)}
              </p>
            </fieldset>

            <fieldset>
              <legend>{t("calculator.addons")}</legend>
              <div className="addon-list">
                {addons.map((a) => (
                  <label key={a.id} className="checkbox addon">
                    <input
                      type="checkbox"
                      checked={selection[a.id]}
                      onChange={(e) => update({ [a.id]: e.target.checked })}
                    />
                    <span className="addon__body">
                      <span>{t(`calculator.${a.id}`)}</span>
                      <span className="addon__price">
                        {price(calculatorPrices[a.priceKey])}
                        {a.monthly && t("common.perMonth")}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </form>

          <aside className="calculator__summary reveal" aria-labelledby="estimate-title">
            <h3 id="estimate-title">{t("calculator.summary")}</h3>
            <div aria-live="polite">
              {nothing ? (
                <p className="calculator__empty">{t("calculator.nothingSelected")}</p>
              ) : (
                <ul className="summary-lines">
                  {estimate.oneTime.map((item) => (
                    <li key={item.id}>
                      <span>{itemLabel(item)}</span>
                      <span>{price(item.amount)}</span>
                    </li>
                  ))}
                  {estimate.monthly.map((item) => (
                    <li key={item.id}>
                      <span>{itemLabel(item)}</span>
                      <span>
                        {price(item.amount)}
                        {t("common.perMonth")}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <dl className="summary-totals">
                <div>
                  <dt>{t("calculator.oneTime")}</dt>
                  <dd>{price(estimate.oneTimeTotal)}</dd>
                </div>
                <div>
                  <dt>{t("calculator.monthly")}</dt>
                  <dd>
                    {price(estimate.monthlyTotal)}
                    <small>{t("common.perMonth")}</small>
                  </dd>
                </div>
              </dl>
            </div>
            <p className="calculator__disclaimer">{t("calculator.disclaimer")}</p>
            <button type="button" className="btn btn--primary btn--block" onClick={requestQuote} disabled={nothing}>
              {t("calculator.cta")} <ArrowRight size={18} aria-hidden="true" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
