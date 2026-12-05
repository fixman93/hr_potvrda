import type { CSSProperties, ReactNode } from "react";
import { QRCodeSVG } from "qrcode.react";
import a1Header from "../assets/a1_header.png";
import {
  STATUS_OPTIONS,
  formatDate,
  type FullCertificateData,
} from "../data/certificateFields";
import "./CertificateDocument.css";

type SectionTheme = "blue" | "green" | "none";

const SECTION_THEME_VARS: Record<SectionTheme, CSSProperties> = {
  blue: {
    "--theme-frame": "#087f9d",
    "--theme-label-bg": "#d4e2ef",
    "--theme-separator": "#d5e0e8",
  } as CSSProperties,
  green: {
    "--theme-frame": "#88c85a",
    "--theme-label-bg": "#eaf3dc",
    "--theme-separator": "#e3ead9",
  } as CSSProperties,
  none: {
    "--theme-frame": "transparent",
    "--theme-label-bg": "transparent",
    "--theme-separator": "#ececec",
  } as CSSProperties,
};

function CertHeader() {
  return (
    <div className="cert-head">
      <img src={a1Header} alt="" className="cert-head-img" />
    </div>
  );
}

function CertFooter({
  docId,
  page,
  showCopyright,
}: {
  docId: string;
  page?: string;
  showCopyright?: boolean;
}) {
  return (
    <div className="cert-footer">
      <span className="cert-footer-id">ID: {docId || " "}</span>
      {showCopyright && (
        <span className="cert-footer-copyright">© European Commission</span>
      )}
      {page && (
        <span className="cert-footer-pagenum">
          <svg
            className="cert-footer-pagenum-bg"
            viewBox="0 0 100 26"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="14,0 100,0 100,26 0,26" fill="#dbe9c2" />
          </svg>
          {page}
        </span>
      )}
    </div>
  );
}

function Frame({
  title,
  theme,
  grow,
  children,
}: {
  title?: string;
  theme: SectionTheme;
  grow?: boolean;
  children: ReactNode;
}) {
  const themed = theme !== "none";
  return (
    <div
      className={`frame${themed ? " frame-themed" : " frame-plain"}${grow ? " frame-grow" : ""}`}
      style={SECTION_THEME_VARS[theme]}
    >
      {themed && (
        <svg
          className="frame-chamfer"
          viewBox="0 0 22 22"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,0 22,0 0,22" fill="#fff" />
        </svg>
      )}
      <div className="frame-inner">
        {title && (
          <div className={`frame-title${themed ? "" : " frame-title-plain"}`}>
            {title}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

function Field({
  num,
  label,
  value,
  wide,
  signature,
  noHighlight,
}: {
  num?: string;
  label: string;
  value?: string;
  wide?: boolean;
  signature?: boolean;
  noHighlight?: boolean;
}) {
  return (
    <div
      className={`cert-field${wide || signature ? " cert-field-wide" : ""}${signature ? " cert-field-signature" : ""}`}
    >
      <div
        className={`cert-field-label${noHighlight ? " cert-field-label-plain" : ""}`}
      >
        {num && <span className="cert-field-num">{num}</span>}
        {label}
      </div>
      <div className="cert-field-value">{value || " "}</div>
    </div>
  );
}

function SubHeader({ children }: { children: ReactNode }) {
  return <div className="cert-subheader">{children}</div>;
}

function Check({
  checked,
  label,
  highlight,
}: {
  checked: boolean;
  label: string;
  highlight?: boolean;
}) {
  return (
    <label className="cert-check">
      <span className={`cert-checkbox${checked ? " checked" : ""}`}>
        {checked && <span className="cert-checkbox-dot" />}
      </span>
      {highlight ? (
        <span className="cert-check-label-highlight">{label}</span>
      ) : (
        label
      )}
    </label>
  );
}

const SECTION5_TITLE =
  "5. PODACI O POSLODAVCU/SAMOSTALNOJ DJELATNOSTI U DRUGIM DRŽAVAMA";

function CertificateDocument({
  data,
  qrValue,
}: {
  data: FullCertificateData;
  qrValue: string;
}) {
  return (
    <div className="cert-document">
      {/* Stranica 1 */}
      <section className="cert-page">
        <CertHeader />

        <div className="cert-info-box">
          <div className="cert-info-tab">INFORMACIJE IMATELJU</div>
          <p>
            Ova potvrda odnosi se na zakonodavstvo o socijalnoj sigurnosti koje
            se na Vas primjenjuje i potvrđuje da nemate obvezu plaćanja doprinosa
            u drugoj državi.
          </p>
          <p>
            Prije nego što napustite državu u kojoj ste osigurani da biste otišli
            raditi u drugu državu, provjerite imate li dokumente na temelju kojih
            u državi u kojoj radite možete ostvariti pravo na potrebna davanja u
            naravi (primjerice medicinsku njegu, liječenje u bolnici i ostalo):
          </p>
          <ul>
            <li>
              ako privremeno boravite u državi u kojoj radite, zatražite od Vašeg
              nositelja zdravstvenog osiguranja Europsku zdravstvenu iskaznicu
              (EHIC). Ovu iskaznicu morate predočiti pružatelju zdravstvene
              usluge, ako Vam tijekom Vašeg boravka zatrebaju zdravstvene usluge.
            </li>
            <li>
              ako se namjeravate preseliti u državu u kojoj radite, zatražite od
              Vašeg nositelja zdravstvenog osiguranja potvrdu S1 i što je moguće
              prije dostavite je nadležnom nositelju zdravstvenog osiguranja u
              mjestu u kojem ćete raditi (**).
            </li>
          </ul>
          <p>
            Nadležni nositelj osiguranja u državi u kojoj boravite privremeno će
            Vam pružiti i posebna davanja u slučaju ozljede na radu ili
            profesionalne bolesti.
          </p>
        </div>

        <Frame title="1. OSOBNI PODACI O IMATELJU" theme="blue">
          <div className="cert-grid">
            <Field
              num="1.1"
              label="Osobni identifikacijski broj"
              value={data.pin}
            />
            <div className="cert-field cert-gender-field">
              <Check checked={data.gender === "F"} label="Žensko" />
              <Check checked={data.gender === "M"} label="Muško" />
            </div>
            <Field num="1.2" label="Prezime" value={data.lastName} wide />
            <Field num="1.3" label="Ime" value={data.firstName} wide />
            <Field
              num="1.4"
              label="Prezime kod rođenja (***)"
              value={data.maidenName}
              wide
            />
            <Field
              num="1.5"
              label="Datum rođenja"
              value={formatDate(data.birthDate)}
            />
            <Field num="1.6" label="Mjesto rođenja" value={data.birthPlace} />
            <Field
              num="1.7"
              label="Državljanstvo"
              value={data.citizenship}
              wide
            />
            <SubHeader>1.8 Adresa u državi prebivališta</SubHeader>
            <Field
              num="1.8.1"
              label="Ulica, broj"
              value={data.permStreet}
              noHighlight
            />
            <Field
              num="1.8.3"
              label="Poštanski broj"
              value={data.permPostal}
              noHighlight
            />
            <Field num="1.8.2" label="Mjesto" value={data.permCity} noHighlight />
            <Field
              num="1.8.4"
              label="Oznaka države"
              value={data.permCountry}
              noHighlight
            />
            <SubHeader>1.9 Adresa u državi boravišta</SubHeader>
            <Field
              num="1.9.1"
              label="Ulica, broj"
              value={data.tempStreet}
              noHighlight
            />
            <Field
              num="1.9.3"
              label="Poštanski broj"
              value={data.tempPostal}
              noHighlight
            />
            <Field num="1.9.2" label="Mjesto" value={data.tempCity} noHighlight />
            <Field
              num="1.9.4"
              label="Oznaka države"
              value={data.tempCountry}
              noHighlight
            />
          </div>
        </Frame>

        <Frame
          title="2. DRŽAVA ČIJE SE ZAKONODAVSTVO PRIMJENJUJE"
          theme="green"
        >
          <div className="cert-grid">
            <Field num="2.1" label="Država članica" value={data.regCountry} wide />
            <Field
              num="2.2"
              label="Početni datum"
              value={formatDate(data.periodStart)}
            />
            <Field
              num="2.3"
              label="Zaključni datum"
              value={formatDate(data.periodEnd)}
            />
          </div>
          <div className="cert-checklist">
            <Check
              checked={data.forActivityPeriod}
              label="2.4 Potvrda se primjenjuje tijekom trajanja djelatnosti"
            />
            <Check
              checked={data.temporaryDetermination}
              label="2.5 Odluka je privremena"
            />
            <Check
              checked={data.transitionalRules}
              label="2.6 Uredba 1408/71 ostaje na snazi na temelju članka 87(8) Uredbe 883/2004"
            />
          </div>
        </Frame>

        <div className="cert-footnotes">
          <p>
            (*) Uredba (EZ) 883/2004, članci od 11. do 16., i Uredba 987/2009,
            članak 19.
          </p>
          <p>
            (**) Za Španjolsku, Švedsku i Portugal potvrdu je potrebno uručiti
            svakoj od sljedećih ustanova: glavnom područnom uredu Državnog zavoda
            za socijalnu sigurnost (INSS), ustanovi za socijalno osiguranje i
            ustanovi za socijalnu sigurnost u mjestu prebivališta.
          </p>
          <p>
            (***) Informacija koju dostavlja imatelj kad ustanovi nije poznata
          </p>
        </div>

        <CertFooter docId={data.docId} page="1 / 3" showCopyright />
      </section>

      {/* Stranica 2 */}
      <section className="cert-page">
        <CertHeader />

        <Frame title="3. POTVRDA VAŠEG STATUSA" theme="green">
          <div className="cert-status-grid">
            {STATUS_OPTIONS.map((option) => (
              <Check
                key={option.code}
                checked={data.status === option.code}
                label={`${option.code} ${option.label}`}
              />
            ))}
          </div>
        </Frame>

        <Frame
          title="4. PODACI O POSLODAVCU/SAMOSTALNOJ DJELATNOSTI U DRŽAVI ČIJE SE ZAKONODAVSTVO PRIMJENJUJE"
          theme="green"
        >
          <div className="cert-checklist cert-checklist-row">
            <Check
              checked={data.employmentType === "employed"}
              label="4.1.1 Zaposlena osoba"
            />
            <Check
              checked={data.employmentType === "self-employed"}
              label="4.1.2 Samozaposlena osoba"
            />
          </div>
          <div className="cert-grid">
            <Field
              num="4.2"
              label="Registarski broj"
              value={data.employerCode}
              wide
            />
            <Field
              num="4.3"
              label="Ime ili naziv"
              value={data.companyName}
              wide
            />
            <SubHeader>4.4 Adresa sjedišta</SubHeader>
            <Field
              num="4.4.1"
              label="Ulica, broj"
              value={data.employerStreet}
              noHighlight
            />
            <Field
              num="4.4.2"
              label="Oznaka države"
              value={data.employerCountry}
              noHighlight
            />
            <Field
              num="4.4.3"
              label="Mjesto"
              value={data.employerCity}
              noHighlight
            />
            <Field
              num="4.4.4"
              label="Poštanski broj"
              value={data.employerPostal}
              noHighlight
            />
          </div>
        </Frame>

        <Frame title={SECTION5_TITLE} theme="green" grow>
          <div className="cert-freetext">
            <div className="cert-freetext-label">
              5.1 Ime(na) ili naziv(i), oznaka(e) društva (društava) ili broda
              (brodova) gdje/na kojima ćete biti zaposleni
            </div>
            <div className="cert-freetext-value">
              {data.hostCompanies || " "}
            </div>
          </div>
          <div className="frame-spacer" />
        </Frame>

        <CertFooter docId={data.docId} page="2 / 3" />
      </section>

      {/* Stranica 3 */}
      <section className="cert-page">
        <CertHeader />

        <Frame title={SECTION5_TITLE} theme="green">
          <div className="cert-freetext">
            <div className="cert-freetext-label">
              5.2 Adresa(e) ili ime(na) broda(ova) na kojoj/na kojima ćete biti
              (samo)zaposleni u državi(ama) domaćinu
            </div>
            <div className="cert-freetext-value cert-freetext-tall">
              {data.hostAddresses || " "}
            </div>
          </div>
          <Check
            checked={data.noFixedAddress}
            label="5.3 Ili, nema stalnu adresu u državi(ama) (samo)zaposlenja"
            highlight
          />
        </Frame>

        <Frame title="6. USTANOVA KOJA IZDAJE POTVRDU" theme="green">
          <div className="cert-grid">
            <Field num="6.1" label="Naziv" value={data.issuerName} wide />
            <Field
              num="6.2"
              label="Ulica i broj"
              value={data.issuerStreet}
              wide
            />
            <Field num="6.3" label="Mjesto" value={data.issuerCity} wide />
            <Field
              num="6.4"
              label="Poštanski broj"
              value={data.issuerPostal}
            />
            <Field num="6.5" label="Oznaka države" value={data.issuerCountry} />
            <Field num="6.6" label="ID ustanove" value={data.issuerId} wide />
            <Field
              num="6.7"
              label="Telefaks"
              value={data.issuerFax}
              wide
            />
            <Field num="6.8" label="Telefon" value={data.issuerPhone} wide />
            <Field num="6.9" label="E-mail" value={data.issuerEmail} wide />
            <Field
              num="6.10"
              label="Datum"
              value={formatDate(data.issueDate)}
              wide
            />
            <Field
              num="6.11"
              label="Potpis"
              value={data.signatureName}
              wide
            />
          </div>

          <div className="cert-stamp-row">
            <span className="cert-stamp-label">PEČAT</span>
          </div>
          <div className="cert-stamp-note">
            <p>
              Ova isprava je izrađena putem IT aplikacije HZMO te vrijedi bez
              potpisa i pečata. Na zadnjoj stranici su podaci za provjeru
              vjerodostojnosti.
            </p>
            <p>
              This document was created through the CPII IT application and is
              valid without a signature or stamp. On the last page there is
              information for verifying authenticity.
            </p>
          </div>
        </Frame>

        <CertFooter docId={data.docId} page="3 / 3" />
      </section>

      {/* Stranica 4 – provjera vjerodostojnosti (digitalni potpis) */}
      <section className="cert-page cert-page-verify">
        <div className="cert-verify-box">
          <div className="cert-verify-top">
            <div className="cert-verify-logo">
              <span className="cert-verify-wordmark">
                hzmo<span className="cert-verify-dot">.</span>
              </span>
              <span className="cert-verify-logosub">
                HRVATSKI ZAVOD ZA MIROVINSKO OSIGURANJE
              </span>
            </div>
            <table className="cert-verify-table">
              <tbody>
                <tr>
                  <td>Vrijeme potpisa:</td>
                  <td>{data.signTime || " "}</td>
                </tr>
                <tr>
                  <td>Izdavatelj certifikata:</td>
                  <td>{data.certIssuer || " "}</td>
                </tr>
                <tr>
                  <td>Broj zapisa:</td>
                  <td>{data.recordId || " "}</td>
                </tr>
                <tr>
                  <td>Kontrolni broj:</td>
                  <td>{data.kontrolniBroj || " "}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="cert-verify-bottom">
            <div className="cert-verify-qr">
              <QRCodeSVG value={qrValue} size={96} marginSize={0} />
            </div>
            <p className="cert-verify-text">
              Digitalno potpisani dokument možete provjeriti skeniranjem QR koda
              ili na adresi: {qrValue}
              <br />
              <br />
              Ukoliko je ova isprava identična prikazanom izvorniku u digitalnom
              obliku Hrvatski zavod za mirovinsko osiguranje potvrđuje točnost
              isprave.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CertificateDocument;
