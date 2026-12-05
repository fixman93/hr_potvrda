export interface A1Certificate {
  pin: string;
  nbr: string;
  /** Prvo slovo prezimena nosioca potvrde (polje 1.2) */
  lastNameInitial: string;
  /** Prvo slovo imena nosioca potvrde (polje 1.3) */
  firstNameInitial: string;
  /** Dan rođenja nosioca potvrde (polje 1.5) */
  birthDay: number;
  /** Datum početka važenja (polje 2.2) */
  periodStart: string;
  /** Datum kraja važenja (polje 2.3) */
  periodEnd: string;
  /** Mesto izdavanja potvrde (polje 6.3) */
  issuePlace: string;
  /** Datum izdavanja potvrde (polje 6.10) */
  issueDate: string;
}

// Privremena statička lista dok se ne poveže prava baza/backend.
export const certificates: A1Certificate[] = [
  {
    pin: "0406992500464",
    nbr: "18011-1193009/2026/1",
    lastNameInitial: "M",
    firstNameInitial: "D",
    birthDay: 4,
    periodStart: "2026-04-14",
    periodEnd: "2026-12-31",
    issuePlace: "PODGORICA",
    issueDate: "2026-04-14",
  },
];

export function findCertificate(
  pin: string,
  nbr: string,
): A1Certificate | undefined {
  const normalizedPin = pin.trim();
  const normalizedNbr = nbr.trim();
  return certificates.find(
    (c) => c.pin === normalizedPin && c.nbr === normalizedNbr,
  );
}
