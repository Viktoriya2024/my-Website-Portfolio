import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, LoaderCircle, Mail, MessageCircle, Phone } from "lucide-react";
import Field from "../components/Field.jsx";
import FormStatus from "../components/FormStatus.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { useI18n } from "../i18n/index.jsx";
import { contact } from "../config/site.js";
import { rules, validate, normalizeUrl } from "../lib/validation.js";
import { submitForm } from "../lib/submitForm.js";
import { whatsappLink } from "../lib/contact.js";
import "./Contact.css";

const serviceOptions = ["web", "redesign", "seo", "ai", "ecommerce", "support", "check", "other"];
const budgetOptions = ["under500", "500to1000", "1000to2000", "over2000", "unsure"];

const empty = {
  name: "",
  company: "",
  email: "",
  phone: "",
  website: "",
  service: "",
  budget: "",
  message: "",
  privacy: false,
  company_website: "", // honeypot
};

const schema = {
  name: [rules.required],
  email: [rules.required, rules.email],
  phone: [rules.phone],
  website: [rules.url],
  service: [rules.required],
  budget: [rules.required],
  message: [rules.required, rules.minLength(20)],
  privacy: [rules.privacy],
};

export default function Contact({ prefill }) {
  const { t, path, lang } = useI18n();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle" });
  const [prefilled, setPrefilled] = useState(false);
  const formRef = useRef(null);

  // Apply selections coming from the calculator or a pricing card.
  useEffect(() => {
    if (!prefill) return;
    setValues((v) => {
      const marker = prefill.summary;
      const message = v.message.includes(marker) ? v.message : [marker, v.message].filter(Boolean).join("\n\n");
      return { ...v, service: prefill.service || v.service, message };
    });
    setErrors((er) => ({ ...er, service: undefined, message: undefined }));
    setPrefilled(true);
    setStatus({ state: "idle" });
  }, [prefill]);

  const onChange = (e) => {
    const { name, type, checked, value } = e.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values, schema);
    setErrors(found);
    const firstInvalid = Object.keys(schema).find((k) => found[k]);
    if (firstInvalid) {
      setStatus({ state: "invalid" });
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus({ state: "sending" });
    try {
      await submitForm("contact", {
        name: values.name.trim(),
        company: values.company.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        website: values.website ? normalizeUrl(values.website) : "",
        service: values.service,
        budget: values.budget,
        message: values.message.trim(),
        privacy: values.privacy,
        language: lang,
        company_website: values.company_website,
      });
      setStatus({ state: "success" });
      setValues(empty);
      setPrefilled(false);
    } catch (error) {
      setStatus({ state: "error", code: error.code || "send" });
    }
  };

  const sending = status.state === "sending";
  const privacyText = t("contact.fields.privacy").split("{link}");
  const wa = whatsappLink();
  const hasDirect = contact.email || contact.phone || wa;

  return (
    <section className="section section--alt contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__layout">
        <div className="contact__intro">
          <SectionHead id="contact-title" label={t("contact.label")} title={t("contact.title")} text={t("contact.text")} />
          <div className="contact__direct reveal">
            <h3>{t("contact.direct")}</h3>
            {hasDirect ? (
              <ul>
                {contact.email && (
                  <li>
                    <Mail size={18} aria-hidden="true" />
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </li>
                )}
                {contact.phone && (
                  <li>
                    <Phone size={18} aria-hidden="true" />
                    <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
                  </li>
                )}
                {wa && (
                  <li>
                    <MessageCircle size={18} aria-hidden="true" />
                    <a href={wa} target="_blank" rel="noopener noreferrer">
                      {t("contact.whatsapp")}
                    </a>
                  </li>
                )}
              </ul>
            ) : (
              <p>{t("contact.contactPending")}</p>
            )}
          </div>
        </div>

        <form ref={formRef} className="contact__form card reveal" onSubmit={onSubmit} noValidate aria-busy={sending}>
          {prefilled && <FormStatus type="info">{t("contact.prefilled")}</FormStatus>}

          <div className="form-grid">
            <Field id="contact-name" label={t("contact.fields.name")} error={errors.name}>
              {(a) => <input {...a} className="input" name="name" autoComplete="name" value={values.name} onChange={onChange} required />}
            </Field>
            <Field id="contact-company" label={t("contact.fields.company")} optional>
              {(a) => (
                <input {...a} className="input" name="company" autoComplete="organization" value={values.company} onChange={onChange} />
              )}
            </Field>
            <Field id="contact-email" label={t("contact.fields.email")} error={errors.email}>
              {(a) => (
                <input {...a} className="input" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} required />
              )}
            </Field>
            <Field id="contact-phone" label={t("contact.fields.phone")} optional error={errors.phone}>
              {(a) => (
                <input {...a} className="input" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={onChange} />
              )}
            </Field>
            <Field id="contact-website" label={t("contact.fields.website")} optional error={errors.website} className="form-grid__full">
              {(a) => (
                <input
                  {...a}
                  className="input"
                  name="website"
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="https://"
                  value={values.website}
                  onChange={onChange}
                />
              )}
            </Field>
            <Field id="contact-service" label={t("contact.fields.service")} error={errors.service}>
              {(a) => (
                <select {...a} className="input" name="service" value={values.service} onChange={onChange} required>
                  <option value="">{t("contact.select")}</option>
                  {serviceOptions.map((o) => (
                    <option key={o} value={o}>
                      {t(`contact.serviceOptions.${o}`)}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field id="contact-budget" label={t("contact.fields.budget")} error={errors.budget}>
              {(a) => (
                <select {...a} className="input" name="budget" value={values.budget} onChange={onChange} required>
                  <option value="">{t("contact.select")}</option>
                  {budgetOptions.map((o) => (
                    <option key={o} value={o}>
                      {t(`contact.budgetOptions.${o}`)}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field id="contact-message" label={t("contact.fields.message")} error={errors.message} className="form-grid__full">
              {(a) => <textarea {...a} className="input" name="message" rows={6} value={values.message} onChange={onChange} required />}
            </Field>
          </div>

          <div className={`field ${errors.privacy ? "field--error" : ""}`}>
            <label className="checkbox" htmlFor="contact-privacy">
              <input
                id="contact-privacy"
                type="checkbox"
                name="privacy"
                checked={values.privacy}
                onChange={onChange}
                aria-invalid={errors.privacy ? "true" : undefined}
                aria-describedby={errors.privacy ? "contact-privacy-error" : undefined}
                required
              />
              <span>
                {privacyText[0]}
                <Link to={path("datenschutz")} target="_blank">
                  {t("contact.fields.privacyLink")}
                </Link>
                {privacyText[1]}
              </span>
            </label>
            {errors.privacy && (
              <p id="contact-privacy-error" className="field__error">
                {t("form.errors.privacy")}
              </p>
            )}
          </div>

          <div className="hp-field" aria-hidden="true">
            <label htmlFor="contact-company-website">Company website</label>
            <input
              id="contact-company-website"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              value={values.company_website}
              onChange={onChange}
            />
          </div>

          {status.state === "invalid" && <FormStatus type="error">{t("form.errors.summary")}</FormStatus>}
          {status.state === "error" && <FormStatus type="error">{t(`form.errors.${status.code}`)}</FormStatus>}
          {status.state === "success" && <FormStatus type="success">{t("contact.success")}</FormStatus>}

          <button type="submit" className="btn btn--primary contact__submit" disabled={sending}>
            {sending ? (
              <>
                <LoaderCircle size={18} className="spinner" aria-hidden="true" /> {t("contact.sending")}
              </>
            ) : (
              <>
                {t("contact.submit")} <ArrowRight size={18} aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
