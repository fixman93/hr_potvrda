import { useMemo, useState, type FormEvent } from "react";
import {
  Globe,
  CircleCheck,
  EyeOff,
  ChevronDown,
  RotateCw,
  Menu,
} from "lucide-react";
import { findDocument } from "../lib/documentStore";
import "./VerifyPage.css";

/* ------------------------------------------------------------------
   URL parametri koje šalje QR kod:
     ?r=<broj dokumenta>&c=<kontrolni broj>
   ------------------------------------------------------------------ */
function readUrlParams() {
  const p = new URLSearchParams(window.location.search);
  return {
    r: p.get("r")?.trim() ?? "",
    c: p.get("c")?.trim() ?? "",
  };
}
const urlParams = readUrlParams();

/* ------------------------------------------------------------------
   Kontrolni kod (captcha) – generira se na klijentu jer još nema
   backenda. Šest znamenki, osvježava se gumbom.
   ------------------------------------------------------------------ */
function randomCaptcha(): string {
  let s = "";
  for (let i = 0; i < 6; i += 1) s += Math.floor(Math.random() * 10);
  return s;
}

type Status = "idle" | "valid" | "invalid";

/* Demo zapis – dok se ne spoji prava baza. Vrijednosti odgovaraju
   primjeru iz QR koda. */
const DEMO_DOCUMENTS: Record<string, { kontrolniBroj: string }> = {
  "e8015987-7f49-4a20-b873-e4e5f29426f4": {
    kontrolniBroj: "185224",
  },
};

function HzmoWordmark() {
  return (
    <span className="hz-wordmark">
      hzmo<span className="hz-dot">.</span>
    </span>
  );
}

function EGradjaniLogo() {
  // Pojednostavljeni "šahovnica" logo e-Građana.
  return (
    <svg
      className="hzmo-brand-logo"
      viewBox="0 0 30 30"
      fill="#fff"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="9" height="9" />
      <rect x="10.5" y="10.5" width="9" height="9" />
      <rect x="21" y="0" width="9" height="9" />
      <rect x="0" y="21" width="9" height="9" />
      <rect x="21" y="21" width="9" height="9" />
    </svg>
  );
}

function CaptchaImage({ code }: { code: string }) {
  return (
    <svg
      className="hzmo-captcha-img"
      viewBox="0 0 240 92"
      role="img"
      aria-label="Kontrolni kod"
    >
      <rect width="240" height="92" fill="#fff" />
      <path
        d="M8 60 C 70 20, 150 78, 232 36"
        stroke="#c9ccd4"
        strokeWidth="1.5"
        fill="none"
      />
      {code.split("").map((d, i) => {
        const x = 24 + i * 34;
        const y = 58 + (i % 2 === 0 ? -4 : 6);
        const rot = (i % 2 === 0 ? -1 : 1) * (6 + (i % 3) * 4);
        return (
          <text
            key={i}
            x={x}
            y={y}
            fill="#2b2f3a"
            fontSize="44"
            fontFamily="Georgia, 'Times New Roman', serif"
            transform={`rotate(${rot} ${x} ${y})`}
          >
            {d}
          </text>
        );
      })}
    </svg>
  );
}

function VerifyPage() {
  const [brojDokumenta, setBrojDokumenta] = useState(urlParams.r);
  const [kontrolniBroj, setKontrolniBroj] = useState(urlParams.c);
  const [captcha, setCaptcha] = useState<string>(() => randomCaptcha());
  const [kontrolniKod, setKontrolniKod] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const [zahtjeviOpen, setZahtjeviOpen] = useState(true);
  const [potvrdeOpen, setPotvrdeOpen] = useState(true);

  const refreshCaptcha = () => {
    setCaptcha(randomCaptcha());
    setKontrolniKod("");
    setCaptchaError(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (kontrolniKod.trim() !== captcha) {
      setCaptchaError(true);
      setStatus("idle");
      refreshCaptcha();
      return;
    }
    setCaptchaError(false);

    const demo = DEMO_DOCUMENTS[brojDokumenta.trim()];
    const demoValid = demo && demo.kontrolniBroj === kontrolniBroj.trim();
    const stored = findDocument(brojDokumenta, kontrolniBroj);
    setStatus(demoValid || stored ? "valid" : "invalid");
  };

  const closeModal = () => setStatus("idle");

  const zahtjevi = useMemo(
    () => [
      "A1 e-Obrasci",
      "Mirovine",
      "Doplatak za djecu",
      "Nacionalna naknada za starije osobe",
    ],
    [],
  );
  const potvrde = useMemo(
    () => [
      "Elektronički zapis o radno pravnom statusu (e-radna knjižica)",
      "Potvrda o stažu i plaći",
      "Obavijest o ostvarenom drugom dohotku",
      "Potvrda o isplaćenom doplatku za djecu",
      "Potvrda o korištenju prava iz mirovinskog osiguranja",
    ],
    [],
  );

  return (
    <div className="hzmo">
      {/* e-Građani top bar */}
      <div className="hzmo-topbar">
        <div className="hzmo-brand">
          <EGradjaniLogo />
          <div className="hzmo-brand-text">
            <strong>e-Građani</strong>
            <span>Informacije i usluge</span>
          </div>
        </div>

        <div className="hzmo-topbar-actions">
          <button type="button" className="hzmo-pill">
            <Globe size={20} strokeWidth={1.75} />
            <span>Filtrirajte e-usluge</span>
          </button>
          <button type="button" className="hzmo-pill hzmo-pill--prijava">
            <CircleCheck size={20} strokeWidth={1.75} />
            <span>Prijava</span>
          </button>
          <button type="button" className="hzmo-iconbtn" aria-label="Sakrij">
            <EyeOff size={20} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className="hzmo-iconbtn"
            aria-label="Pristupačnost"
          >
            <span className="glyph">ß</span>
          </button>
        </div>

        <button
          type="button"
          className="hzmo-topbar-burger"
          aria-label="Izbornik"
        >
          <Menu size={24} strokeWidth={2} />
        </button>
      </div>

      {/* Sidebar + main */}
      <div className="hzmo-body">
        <div className="hzmo-body-inner">
        <aside className="hzmo-sidebar">
          <div className="hzmo-sidebar-logo">
            <HzmoWordmark />
          </div>

          <nav className="hzmo-nav" aria-label="Glavna navigacija">
            <a className="hzmo-nav-item" href="#">
              E-Obavijesti
            </a>

            <button
              type="button"
              className="hzmo-nav-item hzmo-nav-section"
              aria-expanded={zahtjeviOpen}
              onClick={() => setZahtjeviOpen((v) => !v)}
            >
              Zahtjevi
              <ChevronDown size={18} strokeWidth={2} />
            </button>
            {zahtjeviOpen && (
              <div className="hzmo-sublist">
                {zahtjevi.map((label) => (
                  <a className="hzmo-sublink" href="#" key={label}>
                    <span className="marker" aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            )}

            <button
              type="button"
              className="hzmo-nav-item hzmo-nav-section"
              aria-expanded={potvrdeOpen}
              onClick={() => setPotvrdeOpen((v) => !v)}
            >
              Potvrde
              <ChevronDown size={18} strokeWidth={2} />
            </button>
            {potvrdeOpen && (
              <div className="hzmo-sublist">
                {potvrde.map((label) => (
                  <a className="hzmo-sublink" href="#" key={label}>
                    <span className="marker" aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            )}

            <a className="hzmo-nav-item is-active" href="#">
              Provjera vjerodostojnosti
            </a>
            <a className="hzmo-nav-item" href="#">
              Predani zahtjevi
            </a>
            <a className="hzmo-nav-item" href="#">
              Kontakt
            </a>
          </nav>
        </aside>

        <main className="hzmo-main" id="main-content">
          <button
            type="button"
            className="hzmo-main-menu"
            aria-label="Izbornik"
          >
            <Menu size={24} strokeWidth={2} />
          </button>
          <h1 className="hzmo-title">Provjera vjerodostojnosti dokumenta</h1>
          <hr className="hzmo-divider" />

          <form className="hzmo-card" onSubmit={handleSubmit}>
            <div className="hzmo-card-logo">
              <HzmoWordmark />
              <div className="hz-sub">
                HRVATSKI ZAVOD ZA MIROVINSKO OSIGURANJE
              </div>
            </div>

            <p className="hzmo-card-intro">
              Za provjeru vjerodostojnosti dokumenta unesite broj dokumenta i
              kontrolni broj.
            </p>

            <div className="hzmo-field">
              <label htmlFor="broj">Broj dokumenta</label>
              <input
                id="broj"
                className="hzmo-input"
                type="text"
                value={brojDokumenta}
                onChange={(e) => setBrojDokumenta(e.target.value)}
              />
            </div>

            <div className="hzmo-field">
              <label htmlFor="kontrolni">Kontrolni broj</label>
              <input
                id="kontrolni"
                className="hzmo-input"
                type="text"
                value={kontrolniBroj}
                onChange={(e) => setKontrolniBroj(e.target.value)}
              />
            </div>

            <div className="hzmo-field hzmo-captcha">
              <label htmlFor="kod">Kontrolni kod: *</label>
              <CaptchaImage code={captcha} />
              <div className="hzmo-captcha-refresh">
                <button
                  type="button"
                  onClick={refreshCaptcha}
                  aria-label="Osvježi kontrolni kod"
                >
                  <RotateCw size={22} strokeWidth={2} />
                </button>
              </div>
              <input
                id="kod"
                className="hzmo-captcha-input"
                type="text"
                inputMode="numeric"
                value={kontrolniKod}
                onChange={(e) => setKontrolniKod(e.target.value)}
                aria-invalid={captchaError}
              />
              {captchaError && (
                <p className="hzmo-field-error">
                  Kontrolni kod nije ispravan. Pokušajte ponovno.
                </p>
              )}
            </div>

            <button type="submit" className="hzmo-submit">
              Provjeri
            </button>
          </form>

        </main>
        </div>
      </div>

      {status !== "idle" && (
        <div
          className="hzmo-modal-overlay"
          role="presentation"
          onClick={closeModal}
        >
          <div
            className="hzmo-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hzmo-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            {status === "valid" ? (
              <>
                <h2 className="hzmo-modal-title" id="hzmo-modal-title">
                  Provjera uspješna!
                </h2>
                <p className="hzmo-modal-text">
                  Dokument je uspješno validiran.
                </p>
                <a
                  className="hzmo-modal-link"
                  href={`/dokument/${encodeURIComponent(
                    brojDokumenta.trim(),
                  )}.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Preuzmi dokument
                </a>
              </>
            ) : (
              <>
                <h2 className="hzmo-modal-title" id="hzmo-modal-title">
                  Greška
                </h2>
                <p className="hzmo-modal-text">
                  Dokument nije moguće validirati
                </p>
              </>
            )}
            <div className="hzmo-modal-actions">
              <button
                type="button"
                className="hzmo-modal-close"
                onClick={closeModal}
              >
                Zatvori
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VerifyPage;
