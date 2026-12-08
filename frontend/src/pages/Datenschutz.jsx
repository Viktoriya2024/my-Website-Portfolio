import LegalPage, { Value } from "../components/LegalPage.jsx";
import { legal, contact } from "../config/site.js";

// Privacy policy TEMPLATE reflecting how this site is built:
// self-hosted fonts, no cookies, no analytics/tracking, contact form via own backend.
// It is not legal advice: have it reviewed before publishing, and update it whenever
// you add tools (analytics, maps, booking widgets, chat, etc.).
export default function Datenschutz() {
  return (
    <LegalPage page="datenschutz" titleKey="meta.datenschutzTitle" title="Datenschutzerklärung">
      <p>
        <mark className="legal__missing">
          [Vorlage: Vor der Veröffentlichung vollständig ausfüllen und rechtlich prüfen lassen.]
        </mark>
      </p>

      <h2>1. Verantwortliche Stelle</h2>
      <address>
        <Value value={legal.ownerName} label="Vor- und Nachname" />, <Value value={legal.businessName} label="Firmenname" />
        <br />
        <Value value={legal.street} label="Straße und Hausnummer" />,{" "}
        <Value value={legal.postalCode} label="PLZ" /> <Value value={legal.city} label="Ort" />
        <br />
        E-Mail: <Value value={legal.email} label="E-Mail-Adresse" />
      </address>

      <h2>2. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei folgendem Anbieter gehostet: <Value value={legal.hostingProvider} label="Hosting-Anbieter mit Anschrift" />.
        Beim Aufruf der Website verarbeitet der Hosting-Anbieter technisch notwendige Daten (z. B. IP-Adresse, Datum
        und Uhrzeit des Zugriffs, aufgerufene Seite, Browser-Typ), um die Website auszuliefern und ihre Sicherheit zu
        gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und
        stabilen Betrieb).{" "}
        <mark className="legal__missing">[Bitte prüfen: Speicherdauer der Logfiles und ggf. Auftragsverarbeitungsvertrag.]</mark>
      </p>

      <h2>3. Kontaktformular und kostenloser Website-Check</h2>
      <p>
        Wenn Sie das Kontaktformular oder den Website-Check nutzen, werden Ihre Angaben (z. B. Name, E-Mail-Adresse,
        optional Firma, Telefonnummer und Website-Adresse sowie Ihre Nachricht) zur Bearbeitung Ihrer Anfrage
        verarbeitet und per E-Mail an uns übermittelt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre
        Anfrage auf einen Vertrag abzielt, im Übrigen Art. 6 Abs. 1 lit. f DSGVO. Für den E-Mail-Versand nutzen wir:{" "}
        <Value value={legal.emailProvider} label="E-Mail-Anbieter" />. Ihre Daten werden gelöscht, sobald sie für die
        Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.
      </p>

      {contact.whatsapp && (
        <>
          <h2>4. Kontakt über WhatsApp</h2>
          <p>
            Wenn Sie uns über WhatsApp kontaktieren, werden Ihre Daten von WhatsApp (Meta Platforms Ireland Ltd.)
            verarbeitet. Die Nutzung ist freiwillig; alternativ können Sie uns per E-Mail oder über das Kontaktformular
            erreichen.{" "}
            <mark className="legal__missing">[Bitte prüfen und ggf. ergänzen.]</mark>
          </p>
        </>
      )}

      <h2>{contact.whatsapp ? "5" : "4"}. Schriftarten, Cookies und Analyse</h2>
      <p>
        Die auf dieser Website verwendeten Schriftarten sind lokal eingebunden; beim Aufruf wird keine Verbindung zu
        Servern Dritter (z. B. Google Fonts) hergestellt. Diese Website setzt keine Cookies und verwendet keine Analyse-
        oder Tracking-Werkzeuge.
      </p>

      <h2>{contact.whatsapp ? "6" : "5"}. Ihre Rechte</h2>
      <p>Sie haben jederzeit das Recht auf:</p>
      <ul>
        <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO),</li>
        <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO),</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
        <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO).</li>
      </ul>
      <p>
        Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der für Nordrhein-Westfalen
        zuständigen Landesbeauftragten für Datenschutz und Informationsfreiheit (LDI NRW).
      </p>

      <p>
        Stand: <Value value={legal.lastUpdated} label="Datum" />
      </p>
    </LegalPage>
  );
}
