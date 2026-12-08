import { packages, calculatorPrices } from "../config/pricing.js";

export const defaultSelection = {
  packageId: "business",
  languages: 1, // total number of website languages wanted
  seoAudit: false,
  googleBusiness: false,
  chatbot: false,
  maintenance: false,
};

/**
 * Calculates an estimate. Features already included in the chosen package are
 * never charged twice (e.g. Premium already includes two languages).
 * Returns line items so the UI and the quote request show the same breakdown.
 */
export function calculateEstimate(selection, prices = calculatorPrices, pkgs = packages) {
  const pkg = pkgs.find((p) => p.id === selection.packageId) || null;
  const included = pkg ? pkg.includedLanguages : 1;
  const languages = Math.min(Math.max(1, Number(selection.languages) || 1), prices.maxLanguages);
  const extraLanguages = Math.max(0, languages - included);

  const oneTime = [];
  const monthly = [];

  if (pkg) oneTime.push({ id: `package:${pkg.id}`, amount: pkg.price });
  if (extraLanguages > 0) {
    oneTime.push({ id: "extraLanguage", qty: extraLanguages, amount: extraLanguages * prices.extraLanguage });
  }
  if (selection.seoAudit) oneTime.push({ id: "seoAudit", amount: prices.seoAudit });
  if (selection.googleBusiness) oneTime.push({ id: "googleBusiness", amount: prices.googleBusiness });
  if (selection.chatbot) oneTime.push({ id: "chatbot", amount: prices.chatbot });
  if (selection.maintenance) monthly.push({ id: "maintenance", amount: prices.maintenance });

  const sum = (items) => items.reduce((total, item) => total + item.amount, 0);

  return {
    packageId: pkg ? pkg.id : null,
    languages,
    includedLanguages: included,
    extraLanguages,
    oneTime,
    monthly,
    oneTimeTotal: sum(oneTime),
    monthlyTotal: sum(monthly),
  };
}
