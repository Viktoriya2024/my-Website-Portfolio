import { Link } from "react-router-dom";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import Logo from "./Logo.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import { navItems } from "../config/navigation.js";
import { useI18n } from "../i18n/index.jsx";
import { contact, socials, site } from "../config/site.js";
import { services } from "../config/pricing.js";
import { whatsappLink } from "../lib/contact.js";
import "./Footer.css";

export default function Footer({ page }) {
  const { t, path } = useI18n();
  const year = new Date().getFullYear();
  const activeSocials = socials.filter((s) => s.url);
  const hasContact = contact.email || contact.phone || contact.whatsapp;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to={path()} aria-label="VixDev Digital Studio" className="site-footer__logo">
              <Logo />
            </Link>
            <p>{t("footer.description")}</p>
            <LanguageSwitcher page={page} className="lang-switch--footer" />
          </div>

          <div>
            <h2 className="site-footer__title">{t("footer.navigation")}</h2>
            <ul className="site-footer__list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link to={`${path()}#${item.id}`}>{t(item.key)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="site-footer__title">{t("footer.services")}</h2>
            <ul className="site-footer__list">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={`${path()}#services`}>{t(`services.items.${s.id}.title`)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="site-footer__title">{t("footer.contact")}</h2>
            <ul className="site-footer__list site-footer__contact">
              <li>
                <MapPin size={16} aria-hidden="true" />
                {t("footer.location")}
              </li>
              {contact.email && (
                <li>
                  <Mail size={16} aria-hidden="true" />
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <Phone size={16} aria-hidden="true" />
                  <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
                </li>
              )}
              {contact.whatsapp && (
                <li>
                  <MessageCircle size={16} aria-hidden="true" />
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
              )}
              {!hasContact && <li className="site-footer__muted">{t("contact.contactPending")}</li>}
            </ul>
            {activeSocials.length > 0 && (
              <>
                <h2 className="site-footer__title site-footer__title--spaced">{t("footer.social")}</h2>
                <ul className="site-footer__socials">
                  {activeSocials.map((s) => (
                    <li key={s.id}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {site.fullName}. {t("footer.rights")}
          </p>
          <ul>
            <li>
              <Link to={path("impressum")}>{t("footer.impressum")}</Link>
            </li>
            <li>
              <Link to={path("datenschutz")}>{t("footer.datenschutz")}</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
