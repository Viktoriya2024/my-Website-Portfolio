import LegalPage, { Value } from "../components/LegalPage.jsx";
import { legal } from "../config/site.js";

// Impressum according to § 5 DDG. All personal/business data comes from
// src/config/site.js → legal. Nothing is invented here.
export default function Impressum() {
  return (
    <LegalPage page="impressum" titleKey="meta.impressumTitle" title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <address>
        <Value value={legal.businessName} label="Firmenname" />
        <br />
        Inhaberin: <Value value={legal.ownerName} label="Vor- und Nachname" />
        <br />
        <Value value={legal.street} label="Straße und Hausnummer" />
        <br />
        <Value value={legal.postalCode} label="PLZ" /> <Value value={legal.city} label="Ort" />
        <br />
        {legal.country}
      </address>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <Value value={legal.email} label="E-Mail-Adresse" />
        <br />
        Telefon: <Value value={legal.phone} label="Telefonnummer (empfohlen)" />
      </p>

      <h2>Umsatzsteuer</h2>
      {legal.vatId ? (
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {legal.vatId}</p>
      ) : legal.smallBusiness ? (
        <p>Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).</p>
      ) : (
        <p>
          <Value value="" label="USt-IdNr. oder Hinweis auf Kleinunternehmerregelung (§ 19 UStG)" />
        </p>
      )}

      {legal.responsibleForContent && (
        <>
          <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>{legal.responsibleForContent}</p>
        </>
      )}

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>
      <p>
        <mark className="legal__missing">[Bitte prüfen: Diese Erklärung vor Veröffentlichung bestätigen oder anpassen.]</mark>
      </p>
    </LegalPage>
  );
}
