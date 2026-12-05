import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  emptyFullCertificate,
  STATUS_OPTIONS,
  type FullCertificateData,
} from "../data/certificateFields";
import {
  newRecordId,
  randomKontrolniBroj,
  saveDocument,
} from "../lib/documentStore";
import CertificateDocument from "../components/CertificateDocument";
import "../App.css";
import "./NewCertificatePage.css";

type FieldEvent = ChangeEvent<
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
>;

// Dev convenience — popuni obrazac primjerom iz referentnog A1 dokumenta.
const TEST_DATA: FullCertificateData = {
  docId: "2026-25-1-24744-92937940942",
  pin: "92937940942",
  lastName: "MACANOVIĆ",
  firstName: "ĐORĐE",
  maidenName: "MACANOVIĆ",
  birthDate: "2002-09-10",
  birthPlace: "BANJA LUKA",
  citizenship: "BA",
  gender: "M",
  permStreet: "BRAĆE RADIĆA, 21, A",
  permPostal: "10410",
  permCity: "Mraclin",
  permCountry: "HR",
  tempStreet: "",
  tempPostal: "",
  tempCity: "",
  tempCountry: "",
  regCountry: "HRVATSKA",
  periodStart: "2026-06-10",
  periodEnd: "2027-06-10",
  forActivityPeriod: true,
  temporaryDetermination: false,
  transitionalRules: false,
  status: "3.2",
  employmentType: "employed",
  employerCode: "4715365",
  companyName: "ZG-EURO GRAĐENJE D.O.O.",
  employerStreet: "ULICA JOSIPA EUGENA TOMIĆA, 2",
  employerCountry: "HR",
  employerCity: "ZAGREB",
  employerPostal: "10000",
  hostCompanies: "DE\nSI",
  hostAddresses: "NJEMAČKA\nSLOVENIJA",
  noFixedAddress: false,
  issuerName: "HRVATSKI ZAVOD ZA MIROVINSKO OSIGURANJE, PODRUČNA SLUŽBA U ZAGREBU",
  issuerStreet: "TVRTKOVA 5",
  issuerCity: "ZAGREB",
  issuerPostal: "10000",
  issuerCountry: "HR",
  issuerId: "2000",
  issuerFax: "+385 1 4595 735",
  issuerPhone: "+385 1 4595 500",
  issuerEmail: "",
  issueDate: "2026-06-11",
  signatureName: "PREDSTOJNIK PODRUČNE SLUŽBE U ZAGREBU KREŠIMIR MAURAC",
  recordId: "",
  kontrolniBroj: "",
  signTime: "",
  certIssuer: "CN=HRVATSKI ZAVOD ZA MIROVINSKO OSIGURANJE",
};

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function formatSignTime(d: Date): string {
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}. ${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}

function NewCertificatePage() {
  const [form, setForm] = useState<FullCertificateData>(emptyFullCertificate);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const update = (field: keyof FullCertificateData) => (e: FieldEvent) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setGeneratedUrl(null);
    setCopied(false);
  };

  const updateCheckbox =
    (field: keyof FullCertificateData) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.checked }));
      setGeneratedUrl(null);
      setCopied(false);
    };

  // Pri generiranju dokument se "digitalno potpiše": dodijeli mu se broj
  // zapisa (UUID) i kontrolni broj, a QR kod vodi na stranicu za provjeru
  // vjerodostojnosti s parametrima ?r=<broj zapisa>&c=<kontrolni broj>.
  const signAndGenerate = (data: FullCertificateData) => {
    const recordId = newRecordId();
    const kontrolniBroj = randomKontrolniBroj();
    const signTime = formatSignTime(new Date());
    const signed: FullCertificateData = {
      ...data,
      recordId,
      kontrolniBroj,
      signTime,
    };

    const url = `${window.location.origin}/?r=${recordId}&c=${kontrolniBroj}`;

    saveDocument({
      recordId,
      kontrolniBroj,
      docId: data.docId,
      firstName: data.firstName,
      lastName: data.lastName,
      issueDate: data.issueDate,
    });

    setForm(signed);
    setGeneratedUrl(url);
    setCopied(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    signAndGenerate(form);
  };

  const handleFillTestData = () => {
    setForm(TEST_DATA);
    setGeneratedUrl(null);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedUrl) return;
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    const previousTitle = document.title;
    const fileName = [form.lastName, form.firstName, form.pin]
      .map((part) => part.trim())
      .filter(Boolean)
      .join(" ")
      .replace(/[\\/:*?"<>|]/g, "")
      .trim();
    if (fileName) document.title = fileName;
    window.print();
    document.title = previousTitle;
  };

  return (
    <>
      <nav className="breadcrumb-bar" aria-label="Navigacija">
        <div className="breadcrumb-inner">
          <Link to="/">Provjera vjerodostojnosti dokumenta</Link>
          <span aria-hidden="true">›</span>
          <span className="current">Nova potvrda A1</span>
        </div>
      </nav>

      <main className="content-container new-cert-page" id="main-content">
        <h1 className="page-title">Nova potvrda A1</h1>
        <p>
          Unesite sve podatke potvrde. Nakon spremanja dobit ćete potvrdu
          spremnu za ispis te QR kod na zadnjoj stranici koji vodi na stranicu
          za provjeru vjerodostojnosti.
        </p>

        <form onSubmit={handleSubmit} className="a1-form new-cert-form">
          <fieldset className="form-fieldset">
            <legend>Podaci isprave</legend>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="docId">ID isprave:*</label>
                <input
                  id="docId"
                  type="text"
                  value={form.docId}
                  onChange={update("docId")}
                  required
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>1. Osobni podaci o imatelju</legend>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="pin">Osobni identifikacijski broj:*</label>
                <input id="pin" type="text" value={form.pin} onChange={update("pin")} required />
              </div>
              <div className="field-group">
                <label htmlFor="gender">Spol:</label>
                <select id="gender" value={form.gender} onChange={update("gender")}>
                  <option value="">—</option>
                  <option value="F">Žensko</option>
                  <option value="M">Muško</option>
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="lastName">Prezime:*</label>
                <input id="lastName" type="text" value={form.lastName} onChange={update("lastName")} required />
              </div>
              <div className="field-group">
                <label htmlFor="firstName">Ime:*</label>
                <input id="firstName" type="text" value={form.firstName} onChange={update("firstName")} required />
              </div>
              <div className="field-group">
                <label htmlFor="maidenName">Prezime kod rođenja:</label>
                <input id="maidenName" type="text" value={form.maidenName} onChange={update("maidenName")} />
              </div>
              <div className="field-group">
                <label htmlFor="birthDate">Datum rođenja:*</label>
                <input id="birthDate" type="date" value={form.birthDate} onChange={update("birthDate")} required />
              </div>
              <div className="field-group">
                <label htmlFor="birthPlace">Mjesto rođenja:</label>
                <input id="birthPlace" type="text" value={form.birthPlace} onChange={update("birthPlace")} />
              </div>
              <div className="field-group">
                <label htmlFor="citizenship">Državljanstvo:</label>
                <input id="citizenship" type="text" value={form.citizenship} onChange={update("citizenship")} />
              </div>
            </div>

            <p className="fieldset-subheading">1.8 Adresa u državi prebivališta</p>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="permStreet">Ulica, broj:</label>
                <input id="permStreet" type="text" value={form.permStreet} onChange={update("permStreet")} />
              </div>
              <div className="field-group">
                <label htmlFor="permPostal">Poštanski broj:</label>
                <input id="permPostal" type="text" value={form.permPostal} onChange={update("permPostal")} />
              </div>
              <div className="field-group">
                <label htmlFor="permCity">Mjesto:</label>
                <input id="permCity" type="text" value={form.permCity} onChange={update("permCity")} />
              </div>
              <div className="field-group">
                <label htmlFor="permCountry">Oznaka države:</label>
                <input id="permCountry" type="text" value={form.permCountry} onChange={update("permCountry")} />
              </div>
            </div>

            <p className="fieldset-subheading">1.9 Adresa u državi boravišta</p>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="tempStreet">Ulica, broj:</label>
                <input id="tempStreet" type="text" value={form.tempStreet} onChange={update("tempStreet")} />
              </div>
              <div className="field-group">
                <label htmlFor="tempPostal">Poštanski broj:</label>
                <input id="tempPostal" type="text" value={form.tempPostal} onChange={update("tempPostal")} />
              </div>
              <div className="field-group">
                <label htmlFor="tempCity">Mjesto:</label>
                <input id="tempCity" type="text" value={form.tempCity} onChange={update("tempCity")} />
              </div>
              <div className="field-group">
                <label htmlFor="tempCountry">Oznaka države:</label>
                <input id="tempCountry" type="text" value={form.tempCountry} onChange={update("tempCountry")} />
              </div>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>2. Država čije se zakonodavstvo primjenjuje</legend>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="regCountry">Država članica:*</label>
                <input id="regCountry" type="text" value={form.regCountry} onChange={update("regCountry")} required />
              </div>
              <div />
              <div className="field-group">
                <label htmlFor="periodStart">Početni datum:*</label>
                <input id="periodStart" type="date" value={form.periodStart} onChange={update("periodStart")} required />
              </div>
              <div className="field-group">
                <label htmlFor="periodEnd">Zaključni datum:*</label>
                <input id="periodEnd" type="date" value={form.periodEnd} onChange={update("periodEnd")} required />
              </div>
            </div>
            <div className="checkbox-row">
              <label>
                <input type="checkbox" checked={form.forActivityPeriod} onChange={updateCheckbox("forActivityPeriod")} />
                2.4 Potvrda se primjenjuje tijekom trajanja djelatnosti
              </label>
              <label>
                <input type="checkbox" checked={form.temporaryDetermination} onChange={updateCheckbox("temporaryDetermination")} />
                2.5 Odluka je privremena
              </label>
              <label>
                <input type="checkbox" checked={form.transitionalRules} onChange={updateCheckbox("transitionalRules")} />
                2.6 Uredba 1408/71 ostaje na snazi (članak 87(8) Uredbe 883/2004)
              </label>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>3. Potvrda statusa</legend>
            <div className="field-group">
              <label htmlFor="status">Status imatelja:</label>
              <select id="status" value={form.status} onChange={update("status")}>
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.code} value={option.code}>
                    {option.code} {option.label}
                  </option>
                ))}
              </select>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>
              4. Podaci o poslodavcu/samostalnoj djelatnosti u državi čije se
              zakonodavstvo primjenjuje
            </legend>
            <div className="field-group">
              <label htmlFor="employmentType">Vrsta zaposlenja:</label>
              <select id="employmentType" value={form.employmentType} onChange={update("employmentType")}>
                <option value="employed">4.1.1 Zaposlena osoba</option>
                <option value="self-employed">4.1.2 Samozaposlena osoba</option>
              </select>
            </div>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="employerCode">Registarski broj:</label>
                <input id="employerCode" type="text" value={form.employerCode} onChange={update("employerCode")} />
              </div>
              <div className="field-group">
                <label htmlFor="companyName">Ime ili naziv:</label>
                <input id="companyName" type="text" value={form.companyName} onChange={update("companyName")} />
              </div>
              <div className="field-group">
                <label htmlFor="employerStreet">Ulica, broj:</label>
                <input id="employerStreet" type="text" value={form.employerStreet} onChange={update("employerStreet")} />
              </div>
              <div className="field-group">
                <label htmlFor="employerCountry">Oznaka države:</label>
                <input id="employerCountry" type="text" value={form.employerCountry} onChange={update("employerCountry")} />
              </div>
              <div className="field-group">
                <label htmlFor="employerCity">Mjesto:</label>
                <input id="employerCity" type="text" value={form.employerCity} onChange={update("employerCity")} />
              </div>
              <div className="field-group">
                <label htmlFor="employerPostal">Poštanski broj:</label>
                <input id="employerPostal" type="text" value={form.employerPostal} onChange={update("employerPostal")} />
              </div>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>
              5. Podaci o poslodavcu/samostalnoj djelatnosti u drugim državama
            </legend>
            <div className="field-group">
              <label htmlFor="hostCompanies">
                5.1 Ime(na) ili naziv(i), oznaka(e) društva ili broda gdje ćete
                biti zaposleni:
              </label>
              <textarea id="hostCompanies" rows={2} value={form.hostCompanies} onChange={update("hostCompanies")} />
            </div>
            <div className="field-group">
              <label htmlFor="hostAddresses">
                5.2 Adresa(e) ili ime(na) broda(ova) u državi(ama) domaćinu:
              </label>
              <textarea id="hostAddresses" rows={2} value={form.hostAddresses} onChange={update("hostAddresses")} />
            </div>
            <div className="checkbox-row">
              <label>
                <input type="checkbox" checked={form.noFixedAddress} onChange={updateCheckbox("noFixedAddress")} />
                5.3 Ili, nema stalnu adresu u državi(ama) (samo)zaposlenja
              </label>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>6. Ustanova koja izdaje potvrdu</legend>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="issuerName">Naziv:*</label>
                <input id="issuerName" type="text" value={form.issuerName} onChange={update("issuerName")} required />
              </div>
              <div className="field-group">
                <label htmlFor="issuerStreet">Ulica i broj:</label>
                <input id="issuerStreet" type="text" value={form.issuerStreet} onChange={update("issuerStreet")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerCity">Mjesto:*</label>
                <input id="issuerCity" type="text" value={form.issuerCity} onChange={update("issuerCity")} required />
              </div>
              <div className="field-group">
                <label htmlFor="issuerPostal">Poštanski broj:</label>
                <input id="issuerPostal" type="text" value={form.issuerPostal} onChange={update("issuerPostal")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerCountry">Oznaka države:</label>
                <input id="issuerCountry" type="text" value={form.issuerCountry} onChange={update("issuerCountry")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerId">ID ustanove:</label>
                <input id="issuerId" type="text" value={form.issuerId} onChange={update("issuerId")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerFax">Telefaks:</label>
                <input id="issuerFax" type="text" value={form.issuerFax} onChange={update("issuerFax")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerPhone">Telefon:</label>
                <input id="issuerPhone" type="text" value={form.issuerPhone} onChange={update("issuerPhone")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerEmail">E-mail:</label>
                <input id="issuerEmail" type="email" value={form.issuerEmail} onChange={update("issuerEmail")} />
              </div>
              <div className="field-group">
                <label htmlFor="issueDate">Datum:*</label>
                <input id="issueDate" type="date" value={form.issueDate} onChange={update("issueDate")} required />
              </div>
              <div className="field-group">
                <label htmlFor="signatureName">Potpis (ime):</label>
                <input id="signatureName" type="text" value={form.signatureName} onChange={update("signatureName")} />
              </div>
            </div>
          </fieldset>

          <div className="form-actions">
            <button type="submit" className="verify-btn">
              Spremi i izradi potvrdu
            </button>
            <button
              type="button"
              className="copy-btn"
              onClick={handleFillTestData}
            >
              Popuni testnim podacima
            </button>
          </div>
        </form>

        {generatedUrl && (
          <div className="cert-sheet-wrap">
            <div className="no-print copy-row">
              <button type="button" className="copy-btn" onClick={handleCopy}>
                {copied ? "Kopirano" : "Kopiraj poveznicu"}
              </button>
              <button type="button" className="print-btn" onClick={handlePrint}>
                Ispiši / spremi PDF
              </button>
            </div>

            <CertificateDocument data={form} qrValue={generatedUrl} />
          </div>
        )}
      </main>
    </>
  );
}

export default NewCertificatePage;
