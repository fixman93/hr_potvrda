import type { CSSProperties, ReactNode } from "react";
import { QRCodeSVG } from "qrcode.react";
import headerImg from "../assets/header_new.png";
import stampImg from "../assets/zzzs-stamp.png";
import {
  STATUS_OPTIONS,
  formatDate,
  type FullCertificateData,
} from "../data/certificateFields";
import "./CertificateDocument.css";

// Centralised per-section colour themes. A Frame picks one by name; every
// colour a themed section needs (outer frame/heading, field-label
// background, row separators) comes from here rather than being hardcoded
// against the section number, so a future section can reuse any theme — or
// opt out entirely with "none" — without touching CSS. Checkboxes are
// deliberately not themed: every checkbox renders as a plain old-Windows
// style square regardless of section colour.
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

function CertHeader({ nbr }: { nbr: string }) {
  return (
    <div className="cert-header">
      <img src={headerImg} alt="" className="cert-header-img" />
      <span className="cert-header-nbr">{nbr}</span>
    </div>
  );
}

function CertFooter({
  page,
  showCopyright,
}: {
  page: string;
  showCopyright?: boolean;
}) {
  return (
    <div className="cert-footer">
      {showCopyright && (
        <span className="cert-footer-copyright">©Evropska komisija</span>
      )}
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
  "5. PODATKI O DELODAJALCU/SAMOZAPOSLITVI, KO SE OPRAVLJA DEJAVNOST";

function CertificateDocument({
  data,
  qrValue,
}: {
  data: FullCertificateData;
  qrValue: string;
}) {
  const fullName = `${data.firstName} ${data.lastName}`.trim();

  return (
    <div className="cert-document">
      {/* Page 1 */}
      <section className="cert-page">
        <CertHeader nbr={data.nbr} />

        <div className="cert-info-box">
          <div className="cert-info-tab">INFORMACIJE ZA IMETNIKA</div>
          <p>
            To potrdilo zadeva predpise o socialni varnosti, ki se uporabljajo
            za vas, in potrjuje, da niste dolžni plačati prispevkov v drugi
            državi članici.
          </p>
          <p>
            Preden zapustite državo, kjer ste zavarovani, in odidete na delo v
            drugo državo, si priskrbite dokumente, s katerimi boste v državi,
            kjer delate, lahko uveljavljali pravico do potrebnih storitev (npr.
            medicinska oskrba, bolnišnično zdravljenje itn.).
          </p>
          <ul>
            <li>
              Če v državi, kjer delate, začasno bivate, zaprosite pri svojem
              nosilcu zdravstvenega zavarovanja za evropsko kartico
              zdravstvenega zavarovanja. To kartico morate pokazati izvajalcu
              zdravstvenih storitev, kadar potrebujete zdravstvene storitve v
              času bivanja.
            </li>
            <li>
              Če se boste preselili v državo, kjer delate, zaprosite pri svojem
              nosilcu zdravstvenega zavarovanja za obrazec S1 in ga čim prej
              predložite pristojnemu nosilcu zdravstvenega zavarovanja v kraju,
              kjer boste delali (**).
            </li>
          </ul>
          <p>
            Nosilec zavarovanja v državi začasnega prebivališča bo prav tako
            začasno zagotovil posebne storitve v primeru nesreče pri delu ali
            poklicne bolezni.
          </p>
        </div>

        <Frame title="1. OSEBNI PODATKI IMETNIKA" theme="blue">
          <div className="cert-grid">
            <Field
              num="1.1"
              label="Osebna identifikacijska številka"
              value={data.pin}
            />
            <div className="cert-field cert-gender-field">
              <Check checked={data.gender === "F"} label="Ženska" />
              <Check checked={data.gender === "M"} label="Moški" />
            </div>
            <Field num="1.2" label="Priimek" value={data.lastName} wide />
            <Field num="1.3" label="Ime" value={data.firstName} wide />
            <Field
              num="1.4"
              label="Priimek ob rojstvu (***)"
              value={data.maidenName}
              wide
            />
            <Field
              num="1.5"
              label="Datum rojstva"
              value={formatDate(data.birthDate)}
            />
            <Field num="1.6" label="Državljanstvo" value={data.citizenship} />
            <Field
              num="1.7"
              label="Kraj rojstva"
              value={data.birthPlace}
              wide
            />
            <SubHeader>1.8 Naslov v državi stalnega prebivališča</SubHeader>
            <Field
              num="1.8.1"
              label="Ulica, hišna številka"
              value={data.permStreet}
              noHighlight
            />
            <Field
              num="1.8.3"
              label="Poštna številka"
              value={data.permPostal}
              noHighlight
            />
            <Field num="1.8.2" label="Kraj" value={data.permCity} noHighlight />
            <Field
              num="1.8.4"
              label="Oznaka države"
              value={data.permCountry}
              noHighlight
            />
            <SubHeader>1.9 Naslov v državi začasnega prebivališča</SubHeader>
            <Field
              num="1.9.1"
              label="Ulica, hišna številka"
              value={data.tempStreet}
              noHighlight
            />
            <Field
              num="1.9.3"
              label="Poštna številka"
              value={data.tempPostal}
              noHighlight
            />
            <Field num="1.9.2" label="Kraj" value={data.tempCity} noHighlight />
            <Field
              num="1.9.4"
              label="Oznaka države"
              value={data.tempCountry}
              noHighlight
            />
          </div>
        </Frame>

        <Frame
          title="2. PREDPISI DRŽAVE ČLANICE, KI SE UPORABLJAJO"
          theme="green"
        >
          <div className="cert-grid">
            <Field num="2.1" label="Država članica" value={data.regCountry} />
            <div />
            <Field
              num="2.2"
              label="Datum začetka"
              value={formatDate(data.periodStart)}
            />
            <Field
              num="2.3"
              label="Datum konca"
              value={formatDate(data.periodEnd)}
            />
          </div>
          <div className="cert-checklist">
            <Check
              checked={data.forActivityPeriod}
              label="2.4 Potrdilo se uporablja za obdobje opravljanja dejavnosti"
            />
            <Check
              checked={data.temporaryDetermination}
              label="2.5 Določitev je začasna"
            />
            <Check
              checked={data.transitionalRules}
              label="2.6 Uporabljajo se prehodna pravila, kot je določeno v Uredbi (ES) št. 883/2004"
            />
          </div>
        </Frame>

        <div className="cert-footnotes">
          <p>
            (*) Uredba (ES) št. 883/2004, členi 11 do 16, in Uredba (ES) št.
            987/2009, člen 19.
          </p>
          <p>
            (**) V Španiji je treba potrdilo predložiti glavnim pokrajinskim
            uradom Državnega zavoda za socialno varnost (INSS), na Švedskem
            zavodu za socialno zavarovanje in na Portugalskem zavodu za socialno
            varnost v kraju stalnega prebivališča.
          </p>
          <p>
            (***) Imetnik sporoči ta podatek nosilcu, če ta z njim ni seznanjen.
          </p>
        </div>

        <CertFooter page="1/4" showCopyright />
      </section>

      {/* Page 2 */}
      <section className="cert-page">
        <CertHeader nbr={data.nbr} />

        <Frame title="3. POTRDITEV VAŠEGA STATUSA" theme="green">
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

        <Frame title="4. PODATKI O DELODAJALCU/SAMOZAPOSLITVI" theme="green">
          <div className="cert-checklist cert-checklist-row">
            <Check
              checked={data.employmentType === "employed"}
              label="4.1.1 Zaposleni"
            />
            <Check
              checked={data.employmentType === "self-employed"}
              label="4.1.2 Samostojna dejavnost"
            />
          </div>
          <div className="cert-grid">
            <Field
              num="4.2"
              label="Šifra delodajalca/samostojne dejavnosti"
              value={data.employerCode}
              wide
            />
            <Field
              num="4.3"
              label="Ime ali naziv podjetja"
              value={data.companyName}
              wide
            />
            <SubHeader>4.4 Prijavljeni naslov</SubHeader>
            <Field
              num="4.4.1"
              label="Ulica, hišna številka"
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
              label="Kraj"
              value={data.employerCity}
              noHighlight
            />
            <Field
              num="4.4.4"
              label="Poštna številka"
              value={data.employerPostal}
              noHighlight
            />
          </div>
        </Frame>

        <Frame title={SECTION5_TITLE} theme="green" grow>
          <div className="cert-freetext">
            <div className="cert-freetext-label">
              5.1 Imena ali nazivi in šifre podjetij ali ladij ali domačih baz,
              kjer boste zaposleni
            </div>
            <div className="cert-freetext-value">
              {data.hostCompanies || " "}
            </div>
          </div>
          <div className="frame-spacer" />
        </Frame>

        <CertFooter page="2/4" />
      </section>

      {/* Page 3 */}
      <section className="cert-page">
        <CertHeader nbr={data.nbr} />

        <Frame title={SECTION5_TITLE} theme="green" grow>
          <div className="cert-freetext">
            <div className="cert-freetext-label">
              5.2 Naslovi ali imena ladij ali domačih baz, kjer boste
              (samo)zaposleni v državi „gostiteljici“
            </div>
            <div className="cert-freetext-value">
              {data.hostAddresses || " "}
            </div>
          </div>
          <div className="frame-spacer" />
          <Check
            checked={data.noFixedAddress}
            label="5.3 Brez stalnega naslova v državi(ah) (samo)zaposlitve"
            highlight
          />
        </Frame>

        <Frame title="6. NOSILEC, KI IZPOLNI OBRAZEC" theme="green">
          <div className="cert-grid">
            <Field num="6.1" label="Ime" value={data.issuerName} wide />
            <Field
              num="6.2"
              label="Ulica, hišna številka"
              value={data.issuerStreet}
              wide
            />
            <Field num="6.3" label="Kraj" value={data.issuerCity} wide />
            <Field
              num="6.4"
              label="Poštna številka"
              value={data.issuerPostal}
            />
            <Field num="6.5" label="Oznaka države" value={data.issuerCountry} />
            <Field num="6.6" label="ID nosilca" value={data.issuerId} wide />
            <Field
              num="6.7"
              label="Službena številka telefaksa"
              value={data.issuerFax}
              wide
            />
            <Field
              num="6.8"
              label="Službena telefonska številka"
              value={data.issuerPhone}
              wide
            />
            <Field num="6.9" label="E-naslov" value={data.issuerEmail} wide />
            <Field
              num="6.10"
              label="Datum"
              value={formatDate(data.issueDate)}
            />
            <Field
              num="6.11"
              label="Podpis"
              value={data.signatureName}
              signature
            />
          </div>
          <div className="frame-spacer cert-stamp-spacer" />
          <div className="cert-stamp-row">
            <span className="cert-stamp-label">ŽIG</span>
            <img src={stampImg} alt="" className="cert-stamp-img" />
          </div>
        </Frame>

        <CertFooter page="3/4" />
      </section>

      {/* Page 4 */}
      <section className="cert-page cert-page-qr">
        <CertHeader nbr={data.nbr} />

        <Frame theme="green">
          <div className="cert-qr-box">
            <QRCodeSVG value={qrValue} size={110} marginSize={2} />
            <p>
              Uporabite to QR kodo za dostop do spletne strani, kjer se vam
              prikažejo značilni podatki potrdila. Če se ujemajo s podatki, ki
              so natisnjeni na tem potrdilu, je potrdilo veljavno.
            </p>
          </div>
        </Frame>

        <span className="cert-doc-owner">{fullName}</span>

        <CertFooter page="4/4" />
      </section>
    </div>
  );
}

export default CertificateDocument;
