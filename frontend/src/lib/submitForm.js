import { forms } from "../config/site.js";

export class FormError extends Error {
  constructor(code) {
    super(code);
    this.code = code; // "notConfigured" | "send"
  }
}

/**
 * Sends a form to the configured endpoint (VITE_CONTACT_ENDPOINT).
 * Resolves only when the server confirms delivery with { success: true };
 * anything else throws, so the UI never shows a false success message.
 */
export async function submitForm(type, data, { timeoutMs = 15000 } = {}) {
  if (!forms.endpoint) throw new FormError("notConfigured");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(forms.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ type, ...data }),
      signal: controller.signal,
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok || body.success !== true) throw new FormError("send");
    return body;
  } catch (error) {
    if (error instanceof FormError) throw error;
    throw new FormError("send");
  } finally {
    clearTimeout(timer);
  }
}
