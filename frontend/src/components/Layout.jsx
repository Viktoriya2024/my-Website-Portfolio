import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Seo from "./Seo.jsx";
import { useI18n } from "../i18n/index.jsx";

function useScrollToHash() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const id = decodeURIComponent(hash.replace("#", ""));
      if (!id || id === "top") {
        window.scrollTo({ top: 0, behavior: id ? "smooth" : "auto" });
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // Move focus for keyboard and screen reader users without a second scroll
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
}

function useReveal(deps) {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export default function Layout({ page = "", titleKey, noindex, children }) {
  const { t, lang } = useI18n();
  const { pathname } = useLocation();
  useScrollToHash();
  useReveal([pathname, lang]);

  return (
    <>
      <Seo page={page} titleKey={titleKey} noindex={noindex} />
      <a href="#main" className="skip-link">
        {t("nav.skip")}
      </a>
      <Header page={page} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer page={page} />
    </>
  );
}
