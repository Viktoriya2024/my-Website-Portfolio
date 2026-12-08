import { useI18n } from "../i18n/index.jsx";

// Accessible form field: visible label, linked error message, aria-invalid.
export default function Field({ id, label, optional, error, children, className = "" }) {
  const { t } = useI18n();
  const errorId = `${id}-error`;
  const message = error ? (typeof error === "string" ? t(`form.errors.${error}`) : t(`form.errors.${error.key}`, error.vars)) : "";

  return (
    <div className={`field ${error ? "field--error" : ""} ${className}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__optional"> ({t("common.optional")})</span>}
      </label>
      {children({ id, "aria-invalid": error ? "true" : undefined, "aria-describedby": error ? errorId : undefined })}
      {message && (
        <p id={errorId} className="field__error">
          {message}
        </p>
      )}
    </div>
  );
}
