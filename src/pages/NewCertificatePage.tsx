import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { buildCertificateUrl, type CertificateFormData } from "../lib/certificateLink";
import {
  emptyFullCertificate,
  STATUS_OPTIONS,
  type FullCertificateData,
} from "../data/certificateFields";
import CertificateDocument from "../components/CertificateDocument";
import "./NewCertificatePage.css";

type FieldEvent = ChangeEvent<
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
>;

// Dev convenience only — lets "Popuni testnimi podatki" skip manually
// filling every field while checking PDF/print output.
const TEST_DATA: FullCertificateData = {
  nbr: "18011-1234567/2026/1",
  pin: "0105998142030",
  lastName: "Selimović",
  firstName: "Damir",
  maidenName: "Selimović",
  birthDate: "1998-05-01",
  citizenship: "BA",
  birthPlace: "Tuzla",
  gender: "M",
  permStreet: "Vrablova ulica 80",
  permPostal: "2000",
  permCity: "Maribor",
  permCountry: "SI",
  tempStreet: "",
  tempPostal: "",
  tempCity: "",
  tempCountry: "",
  regCountry: "SI",
  periodStart: "2026-01-01",
  periodEnd: "2026-12-31",
  forActivityPeriod: true,
  temporaryDetermination: false,
  transitionalRules: false,
  status: "3.2",
  employmentType: "employed",
  employerCode: "12345",
  companyName: "Primer d.o.o.",
  employerStreet: "Testna ulica 1",
  employerCountry: "SI",
  employerCity: "Ljubljana",
  employerPostal: "1000",
  hostCompanies: "Primer d.o.o., Testna ulica 1, Ljubljana",
  hostAddresses: "",
  noFixedAddress: false,
  issuerName:
    "ZAVOD ZA ZDRAVSTVENO ZAVAROVANJE SLOVENIJE OBMOČNA ENOTA NOVA GORICA",
  issuerStreet: "Gradnikove brigade 1",
  issuerCity: "NOVA GORICA",
  issuerPostal: "5000",
  issuerCountry: "SI",
  issuerId: "0128009",
  issuerFax: "",
  issuerPhone: "+386 5 3381000",
  issuerEmail: "oeng@zzzs.si",
  issueDate: "2026-02-10",
  signatureName: "Tina Švagelj",
};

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

  const generatePreview = (data: FullCertificateData) => {
    const birthDay = data.birthDate
      ? String(Number(data.birthDate.split("-")[2]))
      : "";
    const verifyData: CertificateFormData = {
      pin: data.pin,
      nbr: data.nbr,
      ime: data.firstName,
      prezime: data.lastName,
      danRodjenja: birthDay,
      periodStart: data.periodStart,
      periodEnd: data.periodEnd,
      issuePlace: data.issuerCity,
      issueDate: data.issueDate,
    };
    setGeneratedUrl(buildCertificateUrl(verifyData));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    generatePreview(form);
  };

  const handleFillTestData = () => {
    setForm(TEST_DATA);
    generatePreview(TEST_DATA);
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
          <Link to="/">Preverjanje veljavnosti potrdila A1</Link>
          <span aria-hidden="true">›</span>
          <span className="current">Novo potrdilo A1</span>
        </div>
      </nav>

      <main className="content-container new-cert-page" id="main-content">
        <h1 className="page-title">Novo potrdilo A1</h1>
        <p>
          Vnesite vse podatke potrdila. Po shranitvi boste dobili potrdilo,
          pripravljeno za tiskanje, in kodo QR na zadnji strani, ki vodi na
          stran za preverjanje.
        </p>

        <form onSubmit={handleSubmit} className="a1-form new-cert-form">
          <fieldset className="form-fieldset">
            <legend>Podatki potrdila</legend>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="nbr">Številka potrdila:*</label>
                <input id="nbr" type="text" value={form.nbr} onChange={update("nbr")} required />
              </div>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>1. Osebni podatki imetnika</legend>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="pin">Osebna identifikacijska številka:*</label>
                <input id="pin" type="text" value={form.pin} onChange={update("pin")} required />
              </div>
              <div className="field-group">
                <label htmlFor="gender">Spol:</label>
                <select id="gender" value={form.gender} onChange={update("gender")}>
                  <option value="">—</option>
                  <option value="F">Ženska</option>
                  <option value="M">Moški</option>
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="lastName">Priimek:*</label>
                <input id="lastName" type="text" value={form.lastName} onChange={update("lastName")} required />
              </div>
              <div className="field-group">
                <label htmlFor="firstName">Ime:*</label>
                <input id="firstName" type="text" value={form.firstName} onChange={update("firstName")} required />
              </div>
              <div className="field-group">
                <label htmlFor="maidenName">Priimek ob rojstvu:</label>
                <input id="maidenName" type="text" value={form.maidenName} onChange={update("maidenName")} />
              </div>
              <div className="field-group">
                <label htmlFor="birthDate">Datum rojstva:*</label>
                <input id="birthDate" type="date" value={form.birthDate} onChange={update("birthDate")} required />
              </div>
              <div className="field-group">
                <label htmlFor="citizenship">Državljanstvo:</label>
                <input id="citizenship" type="text" value={form.citizenship} onChange={update("citizenship")} />
              </div>
              <div className="field-group">
                <label htmlFor="birthPlace">Kraj rojstva:</label>
                <input id="birthPlace" type="text" value={form.birthPlace} onChange={update("birthPlace")} />
              </div>
            </div>

            <p className="fieldset-subheading">1.8 Naslov v državi stalnega prebivališča</p>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="permStreet">Ulica, hišna številka:</label>
                <input id="permStreet" type="text" value={form.permStreet} onChange={update("permStreet")} />
              </div>
              <div className="field-group">
                <label htmlFor="permPostal">Poštna številka:</label>
                <input id="permPostal" type="text" value={form.permPostal} onChange={update("permPostal")} />
              </div>
              <div className="field-group">
                <label htmlFor="permCity">Kraj:</label>
                <input id="permCity" type="text" value={form.permCity} onChange={update("permCity")} />
              </div>
              <div className="field-group">
                <label htmlFor="permCountry">Oznaka države:</label>
                <input id="permCountry" type="text" value={form.permCountry} onChange={update("permCountry")} />
              </div>
            </div>

            <p className="fieldset-subheading">1.9 Naslov v državi začasnega prebivališča</p>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="tempStreet">Ulica, hišna številka:</label>
                <input id="tempStreet" type="text" value={form.tempStreet} onChange={update("tempStreet")} />
              </div>
              <div className="field-group">
                <label htmlFor="tempPostal">Poštna številka:</label>
                <input id="tempPostal" type="text" value={form.tempPostal} onChange={update("tempPostal")} />
              </div>
              <div className="field-group">
                <label htmlFor="tempCity">Kraj:</label>
                <input id="tempCity" type="text" value={form.tempCity} onChange={update("tempCity")} />
              </div>
              <div className="field-group">
                <label htmlFor="tempCountry">Oznaka države:</label>
                <input id="tempCountry" type="text" value={form.tempCountry} onChange={update("tempCountry")} />
              </div>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>2. Predpisi države članice, ki se uporabljajo</legend>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="regCountry">Država članica:*</label>
                <input id="regCountry" type="text" value={form.regCountry} onChange={update("regCountry")} required />
              </div>
              <div />
              <div className="field-group">
                <label htmlFor="periodStart">Datum začetka:*</label>
                <input id="periodStart" type="date" value={form.periodStart} onChange={update("periodStart")} required />
              </div>
              <div className="field-group">
                <label htmlFor="periodEnd">Datum konca:*</label>
                <input id="periodEnd" type="date" value={form.periodEnd} onChange={update("periodEnd")} required />
              </div>
            </div>
            <div className="checkbox-row">
              <label>
                <input type="checkbox" checked={form.forActivityPeriod} onChange={updateCheckbox("forActivityPeriod")} />
                2.4 Potrdilo se uporablja za obdobje opravljanja dejavnosti
              </label>
              <label>
                <input type="checkbox" checked={form.temporaryDetermination} onChange={updateCheckbox("temporaryDetermination")} />
                2.5 Določitev je začasna
              </label>
              <label>
                <input type="checkbox" checked={form.transitionalRules} onChange={updateCheckbox("transitionalRules")} />
                2.6 Uporabljajo se prehodna pravila
              </label>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>3. Potrditev statusa</legend>
            <div className="field-group">
              <label htmlFor="status">Status imetnika:</label>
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
            <legend>4. Podatki o delodajalcu/samozaposlitvi</legend>
            <div className="field-group">
              <label htmlFor="employmentType">Vrsta zaposlitve:</label>
              <select id="employmentType" value={form.employmentType} onChange={update("employmentType")}>
                <option value="employed">4.1.1 Zaposleni</option>
                <option value="self-employed">4.1.2 Samostojna dejavnost</option>
              </select>
            </div>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="employerCode">Šifra delodajalca/samostojne dejavnosti:</label>
                <input id="employerCode" type="text" value={form.employerCode} onChange={update("employerCode")} />
              </div>
              <div className="field-group">
                <label htmlFor="companyName">Ime ali naziv podjetja:</label>
                <input id="companyName" type="text" value={form.companyName} onChange={update("companyName")} />
              </div>
              <div className="field-group">
                <label htmlFor="employerStreet">Ulica, hišna številka:</label>
                <input id="employerStreet" type="text" value={form.employerStreet} onChange={update("employerStreet")} />
              </div>
              <div className="field-group">
                <label htmlFor="employerCountry">Oznaka države:</label>
                <input id="employerCountry" type="text" value={form.employerCountry} onChange={update("employerCountry")} />
              </div>
              <div className="field-group">
                <label htmlFor="employerCity">Kraj:</label>
                <input id="employerCity" type="text" value={form.employerCity} onChange={update("employerCity")} />
              </div>
              <div className="field-group">
                <label htmlFor="employerPostal">Poštna številka:</label>
                <input id="employerPostal" type="text" value={form.employerPostal} onChange={update("employerPostal")} />
              </div>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>5. Podatki o delodajalcu, ko se opravlja dejavnost</legend>
            <div className="field-group">
              <label htmlFor="hostCompanies">
                5.1 Imena/šifre podjetij, ladij ali domačih baz, kjer boste zaposleni:
              </label>
              <textarea id="hostCompanies" rows={2} value={form.hostCompanies} onChange={update("hostCompanies")} />
            </div>
            <div className="field-group">
              <label htmlFor="hostAddresses">
                5.2 Naslovi ali imena ladij, kjer boste (samo)zaposleni v državi gostiteljici:
              </label>
              <textarea id="hostAddresses" rows={2} value={form.hostAddresses} onChange={update("hostAddresses")} />
            </div>
            <div className="checkbox-row">
              <label>
                <input type="checkbox" checked={form.noFixedAddress} onChange={updateCheckbox("noFixedAddress")} />
                5.3 Brez stalnega naslova v državi(ah) (samo)zaposlitve
              </label>
            </div>
          </fieldset>

          <fieldset className="form-fieldset">
            <legend>6. Nosilec, ki izpolni obrazec</legend>
            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="issuerName">Ime nosilca:*</label>
                <input id="issuerName" type="text" value={form.issuerName} onChange={update("issuerName")} required />
              </div>
              <div className="field-group">
                <label htmlFor="issuerStreet">Ulica, hišna številka:</label>
                <input id="issuerStreet" type="text" value={form.issuerStreet} onChange={update("issuerStreet")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerCity">Kraj izdaje potrdila:*</label>
                <input id="issuerCity" type="text" value={form.issuerCity} onChange={update("issuerCity")} required />
              </div>
              <div className="field-group">
                <label htmlFor="issuerPostal">Poštna številka:</label>
                <input id="issuerPostal" type="text" value={form.issuerPostal} onChange={update("issuerPostal")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerCountry">Oznaka države:</label>
                <input id="issuerCountry" type="text" value={form.issuerCountry} onChange={update("issuerCountry")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerId">ID nosilca:</label>
                <input id="issuerId" type="text" value={form.issuerId} onChange={update("issuerId")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerFax">Službena številka telefaksa:</label>
                <input id="issuerFax" type="text" value={form.issuerFax} onChange={update("issuerFax")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerPhone">Službena telefonska številka:</label>
                <input id="issuerPhone" type="text" value={form.issuerPhone} onChange={update("issuerPhone")} />
              </div>
              <div className="field-group">
                <label htmlFor="issuerEmail">E-naslov:</label>
                <input id="issuerEmail" type="email" value={form.issuerEmail} onChange={update("issuerEmail")} />
              </div>
              <div className="field-group">
                <label htmlFor="issueDate">Datum izdaje potrdila:*</label>
                <input id="issueDate" type="date" value={form.issueDate} onChange={update("issueDate")} required />
              </div>
              <div className="field-group">
                <label htmlFor="signatureName">Podpis (ime):</label>
                <input id="signatureName" type="text" value={form.signatureName} onChange={update("signatureName")} />
              </div>
            </div>
          </fieldset>

          <div className="form-actions">
            <button type="submit" className="verify-btn">
              Shrani in ustvari potrdilo
            </button>
            <button
              type="button"
              className="copy-btn"
              onClick={handleFillTestData}
            >
              Popuni testnimi podatki
            </button>
          </div>
        </form>

        {generatedUrl && (
          <div className="cert-sheet-wrap">
            <div className="no-print copy-row">
              <button type="button" className="copy-btn" onClick={handleCopy}>
                {copied ? "Kopirano" : "Kopiraj povezavo"}
              </button>
              <button type="button" className="print-btn" onClick={handlePrint}>
                Natisni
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
