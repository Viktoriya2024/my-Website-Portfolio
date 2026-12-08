import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import { useI18n } from "../i18n/index.jsx";
import { navItems } from "../config/navigation.js";
import "./Header.css";

export default function Header({ page }) {
  const { t, path } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 1180 && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled || open ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="container site-header__inner">
        <Link to={path()} className="site-header__logo" aria-label="VixDev Digital Studio" onClick={close}>
          <Logo />
        </Link>

        <nav className="site-nav" aria-label={t("nav.main")}>
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <Link to={`${path()}#${item.id}`}>{t(item.key)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <LanguageSwitcher page={page} className="site-header__lang" />
          <Link to={`${path()}#contact`} className="btn btn--primary btn--sm site-header__cta">
            {t("cta.quote")} <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <div className="container">
          <nav aria-label={t("nav.main")}>
            <ul className="mobile-menu__list">
              {navItems.map((item, i) => (
                <li key={item.id} style={{ "--i": i }}>
                  <Link to={`${path()}#${item.id}`} onClick={close}>
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu__footer">
            <LanguageSwitcher page={page} onNavigate={close} />
            <Link to={`${path()}#contact`} className="btn btn--primary btn--block" onClick={close}>
              {t("cta.quote")} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
