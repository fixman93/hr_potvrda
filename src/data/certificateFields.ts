export const STATUS_OPTIONS: { code: string; label: string }[] = [
  { code: "3.1", label: "Izaslana zaposlena osoba" },
  { code: "3.2", label: "Zaposlena osoba, radi u dvije ili više država" },
  { code: "3.3", label: "Izaslana samozaposlena osoba" },
  { code: "3.4", label: "Samozaposlena osoba u dvije ili više država" },
  { code: "3.5", label: "Državni službenik" },
  { code: "3.6", label: "Ugovorno osoblje" },
  { code: "3.7", label: "Pomorac" },
  {
    code: "3.8",
    label:
      "Radi kao zaposlena osoba i kao samozaposlena osoba u različitim državama",
  },
  {
    code: "3.9",
    label:
      "Radi kao državni službenik u jednoj državi i kao zaposlena/samozaposlena osoba u jednoj ili više drugih država",
  },
  { code: "3.10", label: "Član letačke ili kabinske posade" },
  { code: "3.11", label: "Izuzetak" },
  {
    code: "3.12",
    label: "Radi kao zaposlena/samozaposlena osoba u državi iz točke 2.1",
  },
];

export interface FullCertificateData {
  /** ID isprave (prikazano u podnožju svake stranice) */
  docId: string;

  // 1. Osobni podaci o imatelju
  pin: string;
  lastName: string;
  firstName: string;
  maidenName: string;
  birthDate: string;
  birthPlace: string;
  citizenship: string;
  gender: "M" | "F" | "";
  permStreet: string;
  permPostal: string;
  permCity: string;
  permCountry: string;
  tempStreet: string;
  tempPostal: string;
  tempCity: string;
  tempCountry: string;

  // 2. Država čije se zakonodavstvo primjenjuje
  regCountry: string;
  periodStart: string;
  periodEnd: string;
  forActivityPeriod: boolean;
  temporaryDetermination: boolean;
  transitionalRules: boolean;

  // 3. Potvrda vašeg statusa
  status: string;

  // 4. Podaci o poslodavcu/samostalnoj djelatnosti u državi čije se zakonodavstvo primjenjuje
  employmentType: "employed" | "self-employed" | "";
  employerCode: string;
  companyName: string;
  employerStreet: string;
  employerCountry: string;
  employerCity: string;
  employerPostal: string;

  // 5. Podaci o poslodavcu/samostalnoj djelatnosti u drugim državama
  hostCompanies: string;
  hostAddresses: string;
  noFixedAddress: boolean;

  // 6. Ustanova koja izdaje potvrdu
  issuerName: string;
  issuerStreet: string;
  issuerCity: string;
  issuerPostal: string;
  issuerCountry: string;
  issuerId: string;
  issuerFax: string;
  issuerPhone: string;
  issuerEmail: string;
  issueDate: string;
  signatureName: string;

  // Zadnja stranica – podaci za provjeru vjerodostojnosti (digitalni potpis)
  recordId: string; // Broj zapisa (UUID) = parametar ?r
  kontrolniBroj: string; // Kontrolni broj = parametar ?c
  signTime: string; // Vrijeme potpisa
  certIssuer: string; // Izdavatelj certifikata
}

export const emptyFullCertificate: FullCertificateData = {
  docId: "",

  pin: "",
  lastName: "",
  firstName: "",
  maidenName: "",
  birthDate: "",
  birthPlace: "",
  citizenship: "HR",
  gender: "",
  permStreet: "",
  permPostal: "",
  permCity: "",
  permCountry: "HR",
  tempStreet: "",
  tempPostal: "",
  tempCity: "",
  tempCountry: "",

  regCountry: "HRVATSKA",
  periodStart: "",
  periodEnd: "",
  forActivityPeriod: true,
  temporaryDetermination: false,
  transitionalRules: false,

  status: "3.2",

  employmentType: "employed",
  employerCode: "",
  companyName: "",
  employerStreet: "",
  employerCountry: "HR",
  employerCity: "",
  employerPostal: "",

  hostCompanies: "",
  hostAddresses: "",
  noFixedAddress: false,

  issuerName: "HRVATSKI ZAVOD ZA MIROVINSKO OSIGURANJE, PODRUČNA SLUŽBA U ZAGREBU",
  issuerStreet: "",
  issuerCity: "ZAGREB",
  issuerPostal: "10000",
  issuerCountry: "HR",
  issuerId: "2000",
  issuerFax: "",
  issuerPhone: "",
  issuerEmail: "",
  issueDate: "",
  signatureName: "",

  recordId: "",
  kontrolniBroj: "",
  signTime: "",
  certIssuer: "CN=HRVATSKI ZAVOD ZA MIROVINSKO OSIGURANJE",
};

export function formatDate(iso: string): string {
  if (!iso) return "";
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}.`;
}
