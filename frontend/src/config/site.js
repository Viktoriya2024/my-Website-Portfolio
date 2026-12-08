// Central site configuration.
// Everything marked TODO must be completed before the site goes to production.
// Never put secrets in this file: it is shipped to the browser.

const env = import.meta.env;

export const site = {
  brand: "VixDev",
  brandSubtitle: "Digital Studio",
  fullName: "VixDev Digital Studio",
  founder: "Viktoriya",
  city: "Düsseldorf",
  country: "Germany",

  // Production domain, e.g. "https://www.example.de" (no trailing slash).
  // Set VITE_SITE_URL in the hosting environment once the domain is confirmed.
  siteUrl: (env.VITE_SITE_URL || "").replace(/\/$/, ""),

  // Search engines may only index the site when this is explicitly "true".
  allowIndexing: env.VITE_ALLOW_INDEXING === "true",
};

// Contact details shown on the site. Empty values are simply not displayed.
// TODO: fill in your real business contact details.
export const contact = {
  email: env.VITE_CONTACT_EMAIL || "", // e.g. "hello@your-domain.de"
  phone: env.VITE_CONTACT_PHONE || "", // display format, e.g. "+49 211 000000"
  // WhatsApp number in international format, digits only, e.g. "49211000000".
  whatsapp: env.VITE_WHATSAPP_NUMBER || "",
};

// Social media profiles. Leave a URL empty to hide that icon.
// TODO: add your real profiles.
export const socials = [
  { id: "linkedin", label: "LinkedIn", url: "" },
  { id: "github", label: "GitHub", url: "" },
  { id: "instagram", label: "Instagram", url: "" },
];

// Legal information for the Impressum (§ 5 DDG) and Datenschutzerklärung.
// TODO: complete every field before production. Pages show a visible
// warning while any required field is empty.
export const legal = {
  ownerName: "", // full legal name of the business owner
  businessName: "VixDev Digital Studio",
  street: "",
  postalCode: "",
  city: "",
  country: "Deutschland",
  email: "", // must be a working address
  phone: "",
  vatId: "", // USt-IdNr., if you have one
  smallBusiness: null, // true if you use § 19 UStG (Kleinunternehmerregelung)
  responsibleForContent: "", // person responsible acc. to § 18 Abs. 2 MStV, if needed
  hostingProvider: "", // e.g. name and address of your hosting provider
  emailProvider: "", // provider used to deliver contact form emails
  lastUpdated: "",
};

export const legalComplete = Boolean(
  legal.ownerName && legal.street && legal.postalCode && legal.city && legal.email,
);

// Contact form delivery endpoint (see README, "Contact form").
export const forms = {
  endpoint: env.VITE_CONTACT_ENDPOINT || "",
};
