export const STATUS_OPTIONS: { code: string; label: string }[] = [
  { code: "3.1", label: "Napotena zaposlena oseba" },
  { code: "3.2", label: "Zaposlena oseba, ki dela v dveh ali več državah" },
  { code: "3.3", label: "Napotena samozaposlena oseba" },
  {
    code: "3.4",
    label: "Samozaposlena oseba, ki dela v dveh ali več državah",
  },
  { code: "3.5", label: "Javni uslužbenec" },
  { code: "3.6", label: "Pogodbeni uslužbenec" },
  { code: "3.7", label: "Pomorščak" },
  {
    code: "3.8",
    label: "Zaposlena in samozaposlena oseba, ki dela v različnih državah",
  },
  {
    code: "3.9",
    label:
      "Javni uslužbenec, ki dela v eni državi, in zaposlena/samozaposlena oseba, ki dela v eni ali več drugih državah",
  },
  { code: "3.10", label: "Člani letalske posadke ali kabinskega osebja" },
  { code: "3.11", label: "Izjema" },
  {
    code: "3.12",
    label: "Zaposlena/samozaposlena oseba, ki dela v državi iz točke 2.1",
  },
];

export interface FullCertificateData {
  nbr: string;

  // 1. Osebni podatki imetnika
  pin: string;
  lastName: string;
  firstName: string;
  maidenName: string;
  birthDate: string;
  citizenship: string;
  birthPlace: string;
  gender: "M" | "F" | "";
  permStreet: string;
  permPostal: string;
  permCity: string;
  permCountry: string;
  tempStreet: string;
  tempPostal: string;
  tempCity: string;
  tempCountry: string;

  // 2. Predpisi države članice, ki se uporabljajo
  regCountry: string;
  periodStart: string;
  periodEnd: string;
  forActivityPeriod: boolean;
  temporaryDetermination: boolean;
  transitionalRules: boolean;

  // 3. Potrditev vašega statusa
  status: string;

  // 4. Podatki o delodajalcu/samozaposlitvi
  employmentType: "employed" | "self-employed" | "";
  employerCode: string;
  companyName: string;
  employerStreet: string;
  employerCountry: string;
  employerCity: string;
  employerPostal: string;

  // 5. Podatki o delodajalcu/samozaposlitvi, ko se opravlja dejavnost
  hostCompanies: string;
  hostAddresses: string;
  noFixedAddress: boolean;

  // 6. Nosilec, ki izpolni obrazec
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
}

export const emptyFullCertificate: FullCertificateData = {
  nbr: "",

  pin: "",
  lastName: "",
  firstName: "",
  maidenName: "",
  birthDate: "",
  citizenship: "SI",
  birthPlace: "",
  gender: "",
  permStreet: "",
  permPostal: "",
  permCity: "",
  permCountry: "SI",
  tempStreet: "",
  tempPostal: "",
  tempCity: "",
  tempCountry: "",

  regCountry: "SI",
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
  employerCountry: "SI",
  employerCity: "",
  employerPostal: "",

  hostCompanies: "",
  hostAddresses: "",
  noFixedAddress: false,

  issuerName: "",
  issuerStreet: "",
  issuerCity: "",
  issuerPostal: "",
  issuerCountry: "SI",
  issuerId: "",
  issuerFax: "",
  issuerPhone: "",
  issuerEmail: "",
  issueDate: "",
  signatureName: "",
};

export function formatDate(iso: string): string {
  if (!iso) return "";
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}
