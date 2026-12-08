import Icon from "../components/Icon.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { useI18n } from "../i18n/index.jsx";
import "./Why.css";

const benefits = [
  { id: "pricing", icon: "euro" },
  { id: "direct", icon: "chat" },
  { id: "individual", icon: "fingerprint" },
  { id: "modern", icon: "cpu" },
  { id: "mobile", icon: "phone" },
  { id: "multilingual", icon: "languages" },
  { id: "noSubscription", icon: "unlock" },
  { id: "support", icon: "lifebuoy" },
];

export default function Why() {
  const { t } = useI18n();

  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container">
        <SectionHead center id="why-title" label={t("why.label")} title={t("why.title")} text={t("why.text")} />
        <ul className="why__grid">
          {benefits.map((b, i) => (
            <li key={b.id} className="why__item reveal" style={{ "--reveal-delay": `${(i % 4) * 0.06}s` }}>
              <span className="why__icon">
                <Icon name={b.icon} size={22} />
              </span>
              <h3>{t(`why.items.${b.id}.title`)}</h3>
              <p>{t(`why.items.${b.id}.text`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
