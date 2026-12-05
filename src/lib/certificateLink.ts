import { findCertificate, type A1Certificate } from "../data/certificates";

export interface CertificateFormData {
  pin: string;
  nbr: string;
  ime: string;
  prezime: string;
  danRodjenja: string;
  periodStart: string;
  periodEnd: string;
  issuePlace: string;
  issueDate: string;
}

const PARAM_KEYS = [
  "pin",
  "nbr",
  "ime",
  "prezime",
  "danRodjenja",
  "pocetak",
  "kraj",
  "mjesto",
  "datumIzdavanja",
] as const;

export type EmbeddedCertParams = Record<(typeof PARAM_KEYS)[number], string>;

export function buildCertificateUrl(data: CertificateFormData): string {
  const params = new URLSearchParams({
    pin: data.pin.trim(),
    nbr: data.nbr.trim(),
    ime: data.ime.trim(),
    prezime: data.prezime.trim(),
    danRodjenja: data.danRodjenja.trim(),
    pocetak: data.periodStart,
    kraj: data.periodEnd,
    mjesto: data.issuePlace.trim(),
    datumIzdavanja: data.issueDate,
  });
  return `${window.location.origin}/?${params.toString()}`;
}

/**
 * Reads every certificate field carried in the URL's query string. Call this
 * once per page load (e.g. at module scope) and keep the result — don't
 * re-read window.location.search on every check, since the verify form
 * rewrites the pin/nbr query params as the user types, which would otherwise
 * make the "does the typed pin/nbr match the QR-embedded pin/nbr" check
 * trivially true.
 */
export function readEmbeddedParams(search: string): EmbeddedCertParams {
  const params = new URLSearchParams(search);
  return Object.fromEntries(
    PARAM_KEYS.map((key) => [key, params.get(key) ?? ""]),
  ) as EmbeddedCertParams;
}

/**
 * A QR/link generated on the "new certificate" page carries every field as a
 * query param, since there is no backend to look values up from. If the pin
 * and nbr the user typed match the pin/nbr originally embedded in the URL
 * (captured via readEmbeddedParams when the page loaded), and all fields are
 * present, the certificate is built straight from those embedded values.
 * Otherwise falls back to the static demo list in certificates.ts.
 */
export function resolveCertificate(
  pin: string,
  nbr: string,
  embedded: EmbeddedCertParams,
): A1Certificate | undefined {
  const trimmedPin = pin.trim();
  const trimmedNbr = nbr.trim();

  const hasFullData = PARAM_KEYS.every((key) => embedded[key] !== "");

  if (
    hasFullData &&
    embedded.pin === trimmedPin &&
    embedded.nbr === trimmedNbr
  ) {
    return {
      pin: embedded.pin,
      nbr: embedded.nbr,
      lastNameInitial: embedded.prezime.charAt(0).toUpperCase(),
      firstNameInitial: embedded.ime.charAt(0).toUpperCase(),
      birthDay: Number(embedded.danRodjenja),
      periodStart: embedded.pocetak,
      periodEnd: embedded.kraj,
      issuePlace: embedded.mjesto,
      issueDate: embedded.datumIzdavanja,
    };
  }

  return findCertificate(trimmedPin, trimmedNbr);
}
