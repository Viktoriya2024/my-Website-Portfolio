import { contact } from "../config/site.js";

// WhatsApp click-to-chat link (https://wa.me/<number>?text=...). Returns "" if not configured.
export function whatsappLink(text = "") {
  if (!contact.whatsapp) return "";
  const number = contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
