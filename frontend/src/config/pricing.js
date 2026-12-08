// Central pricing configuration.
// Change prices and package contents here. Text for each feature key lives in
// the translation files (src/i18n/locales/*.js) under `pricing.features`.
// Prices are in euros.

export const currency = "EUR";

// Main website packages (shown in the hero, pricing section and calculator).
export const packages = [
  {
    id: "starter",
    price: 249,
    includedLanguages: 1,
    features: [
      "onePage",
      "modernDesign",
      "responsive",
      "contactWhatsapp",
      "basicSeoSetup",
      "oneRevision",
      "delivery3to5",
    ],
    // Short feature list for the hero preview cards
    preview: ["onePage", "responsive", "contactWhatsapp"],
  },
  {
    id: "business",
    price: 449,
    recommended: true,
    includedLanguages: 1,
    features: [
      "upTo5Pages",
      "customResponsive",
      "contactForm",
      "basicSeoOptimization",
      "analytics",
      "oneRevision",
      "delivery5to7",
    ],
    preview: ["upTo5Pages", "contactForm", "basicSeoOptimization"],
  },
  {
    id: "premium",
    price: 749,
    includedLanguages: 2,
    features: [
      "upTo8Pages",
      "premiumDesign",
      "twoLanguages",
      "extendedSeo",
      "booking",
      "analytics",
      "oneRevision",
      "delivery7to14",
    ],
    preview: ["upTo8Pages", "twoLanguages", "booking"],
  },
];

// Monthly maintenance plan.
export const maintenance = {
  id: "maintenance",
  price: 39,
  monthly: true,
  features: ["techSupport", "functionalityChecks", "minorUpdates", "thirtyMinutes"],
};

// Service cards. `icon` is a Lucide icon name mapped in src/sections/Services.jsx.
// `image` is optional: set it to e.g. "/images/services/web.jpg" to show an image.
export const services = [
  { id: "web", icon: "laptop", price: 249, link: "#pricing", image: null },
  { id: "redesign", icon: "sparkles", price: 199, link: "#website-check", image: null },
  { id: "seo", icon: "chart", price: 79, link: "#contact", image: null },
  { id: "ai", icon: "bot", price: 149, link: "#contact", image: null },
  { id: "ecommerce", icon: "cart", price: 599, link: "#contact", image: null },
  { id: "support", icon: "support", price: 39, monthly: true, link: "#pricing", image: null },
];

// Additional services list.
export const extras = [
  { id: "seoAudit", price: 79 },
  { id: "bugFixes", price: 39 },
  { id: "redesign", price: 199 },
  { id: "extraLanguage", price: 99 },
  { id: "googleBusiness", price: 79 },
  { id: "chatbot", price: 199 },
  { id: "automation", price: 149 },
];

// Prices used by the calculator. Kept in one place so the calculator and the
// lists above never disagree.
export const calculatorPrices = {
  extraLanguage: extras.find((e) => e.id === "extraLanguage").price,
  seoAudit: extras.find((e) => e.id === "seoAudit").price,
  googleBusiness: extras.find((e) => e.id === "googleBusiness").price,
  chatbot: extras.find((e) => e.id === "chatbot").price,
  maintenance: maintenance.price,
  maxLanguages: 4,
};
