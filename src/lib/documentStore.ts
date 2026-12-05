/**
 * Privremena pohrana izdanih dokumenata u localStorage – dok se ne spoji
 * pravi backend. Omogućuje da stranica za provjeru vjerodostojnosti
 * (?r=<recordId>&c=<kontrolniBroj>) prepozna dokument generiran u ovoj
 * aplikaciji i potvrdi ga.
 */

const STORAGE_KEY = "hzmo_izdani_dokumenti";

export interface StoredDocument {
  recordId: string;
  kontrolniBroj: string;
  docId: string;
  firstName: string;
  lastName: string;
  issueDate: string;
}

type Store = Record<string, StoredDocument>;

function readStore(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    return {};
  }
}

export function saveDocument(doc: StoredDocument): void {
  try {
    const store = readStore();
    store[doc.recordId] = doc;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    /* localStorage nedostupan – tiho preskoči */
  }
}

export function findDocument(
  recordId: string,
  kontrolniBroj: string,
): StoredDocument | undefined {
  const doc = readStore()[recordId.trim()];
  if (doc && doc.kontrolniBroj === kontrolniBroj.trim()) return doc;
  return undefined;
}

/** Nasumičan 6-znamenkasti kontrolni broj. */
export function randomKontrolniBroj(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

/** UUID v4 – koristi crypto kad je dostupan, inače fallback. */
export function newRecordId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
