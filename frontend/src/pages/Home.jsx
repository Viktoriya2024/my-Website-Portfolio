import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import Hero from "../sections/Hero.jsx";
import Services from "../sections/Services.jsx";
import Pricing from "../sections/Pricing.jsx";
import Extras from "../sections/Extras.jsx";
import Portfolio from "../sections/Portfolio.jsx";
import About from "../sections/About.jsx";
import Why from "../sections/Why.jsx";
import Calculator from "../sections/Calculator.jsx";
import WebsiteCheck from "../sections/WebsiteCheck.jsx";
import Contact from "../sections/Contact.jsx";
import { useI18n } from "../i18n/index.jsx";

export default function Home() {
  const { t, path } = useI18n();
  const navigate = useNavigate();
  const [prefill, setPrefill] = useState(null);

  // Calculator → contact form
  const requestQuote = useCallback(
    (quote) => {
      setPrefill({ ...quote, nonce: Date.now() });
      navigate(`${path()}#contact`);
    },
    [navigate, path],
  );

  // Pricing card → contact form (the card's link already scrolls to #contact)
  const choosePlan = useCallback(
    (planId) => {
      setPrefill({
        service: planId === "maintenance" ? "support" : "web",
        summary: `${t("calculator.package")}: ${t(`pricing.names.${planId}`)}`,
        nonce: Date.now(),
      });
    },
    [t],
  );

  return (
    <Layout>
      <Hero />
      <Services />
      <Pricing onChoose={choosePlan} />
      <Extras />
      <Portfolio />
      <About />
      <Why />
      <Calculator onRequestQuote={requestQuote} />
      <WebsiteCheck />
      <Contact prefill={prefill} />
    </Layout>
  );
}
