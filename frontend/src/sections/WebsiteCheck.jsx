import { useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import Field from "../components/Field.jsx";
import FormStatus from "../components/FormStatus.jsx";
import { useI18n } from "../i18n/index.jsx";
import { rules, validate, normalizeUrl } from "../lib/validation.js";
import { submitForm } from "../lib/submitForm.js";
import "./WebsiteCheck.css";

const schema = { url: [rules.required, rules.url], email: [rules.required, rules.email] };

export default function WebsiteCheck() {
  const { t, lang } = useI18n();
  const [values, setValues] = useState({ url: "", email: "", company_website: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values, schema);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`check-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus({ state: "sending" });
    try {
      await submitForm("website-check", {
        website: normalizeUrl(values.url),
        email: values.email.trim(),
        language: lang,
        company_website: values.company_website, // honeypot
      });
      setStatus({ state: "success" });
      setValues({ url: "", email: "", company_website: "" });
    } catch (error) {
      setStatus({ state: "error", code: error.code || "send" });
    }
  };

  const sending = status.state === "sending";

  return (
    <section className="section website-check" id="website-check" aria-labelledby="check-title">
      <div className="container">
        <div className="website-check__panel reveal">
          <div className="website-check__copy">
            <p className="eyebrow">{t("check.label")}</p>
            <h2 id="check-title">{t("check.title")}</h2>
            <p>{t("check.text")}</p>
            <ul className="website-check__points">
              {t("check.points").map((p) => (
                <li key={p}>
                  <Check size={16} aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </div>

          <form className="website-check__form" onSubmit={onSubmit} noValidate aria-busy={sending}>
            <Field id="check-url" label={t("check.url")} error={errors.url}>
              {(a11y) => (
                <input
                  {...a11y}
                  className="input"
                  name="url"
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  placeholder={t("check.urlPlaceholder")}
                  value={values.url}
                  onChange={onChange}
                  required
                />
              )}
            </Field>
            <Field id="check-email" label={t("check.email")} error={errors.email}>
              {(a11y) => (
                <input
                  {...a11y}
                  className="input"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={onChange}
                  required
                />
              )}
            </Field>
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="check-company-website">Company website</label>
              <input
                id="check-company-website"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                value={values.company_website}
                onChange={onChange}
              />
            </div>
            <button type="submit" className="btn btn--dark btn--block" disabled={sending}>
              {sending ? (
                <>
                  <LoaderCircle size={18} className="spinner" aria-hidden="true" /> {t("check.sending")}
                </>
              ) : (
                <>
                  {t("check.submit")} <ArrowRight size={18} aria-hidden="true" />
                </>
              )}
            </button>
            {status.state === "success" && <FormStatus type="success">{t("check.success")}</FormStatus>}
            {status.state === "error" && <FormStatus type="error">{t(`form.errors.${status.code}`)}</FormStatus>}
            <p className="website-check__note">{t("check.note")}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
