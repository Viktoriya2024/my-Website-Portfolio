// Small, dependency-free validators. Each returns an error key (see form.errors.*) or "".

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()./-]{6,20}$/;

export function normalizeUrl(value) {
  const v = value.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

export function isValidUrl(value) {
  try {
    const url = new URL(normalizeUrl(value));
    return ["http:", "https:"].includes(url.protocol) && url.hostname.includes(".");
  } catch {
    return false;
  }
}

export const rules = {
  required: (v) => (typeof v === "boolean" ? !v : !String(v ?? "").trim()) && "required",
  email: (v) => v && !EMAIL.test(v.trim()) && "email",
  url: (v) => v && !isValidUrl(v) && "url",
  phone: (v) => v && !PHONE.test(v.trim()) && "phone",
  privacy: (v) => !v && "privacy",
  minLength: (min) => (v) => v && v.trim().length < min && { key: "minLength", vars: { min } },
};

// schema: { field: [rule, rule, …] } → { field: errorKey | {key, vars} }
export function validate(values, schema) {
  const errors = {};
  for (const [field, fieldRules] of Object.entries(schema)) {
    for (const rule of fieldRules) {
      const result = rule(values[field]);
      if (result) {
        errors[field] = result;
        break;
      }
    }
  }
  return errors;
}
