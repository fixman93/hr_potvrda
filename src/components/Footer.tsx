import { ChevronUp, Cookie } from "lucide-react";
import FamilyFriendlyBadge from "./FamilyFriendlyBadge";
import "./Footer.css";

const aboutLinks = [
  "Osnovni podatki",
  "Organiziranost in poslovanje",
  "Vodstvo in upravljanje",
  "Letno poročilo",
  "Razvoj ZZZS",
  "Zaposlitev v ZZZS",
  "Javne dražbe, javno zbiranje ponudb in neposredne pogodbe",
  "Uporaba počitniških enot",
  "Uporaba konferenčnih prostorov",
  "Anketa o zadovoljstvu strank",
];

const areaLinks = [
  "Zdravstveno zavarovanje",
  "Obvezno zdravstveno zavarovanje za dolgotrajno oskrbo",
  "Kartica zdravstvenega zavarovanja",
  "Seznam izvajalcev zdravstvenih storitev",
  "Seznam dobaviteljev medicinskih pripomočkov",
  "Čakalne dobe in ordinacijski časi v zdravstvu",
  "Načrtovano zdravljenje v tujini",
  "Centralna baza zdravil",
  "Elektronske storitve ZZZS",
  "Elektronske vloge za povračilo stroškov, nastalih v Sloveniji",
];

const infoLinks = [
  "Kontaktni center",
  "Splošne informacije za stranke (vprašanja in odgovori)",
  "Pravni akti ZZZS",
  "Informacije javnega značaja",
  "Varstvo osebnih podatkov",
  "Odnosi z mediji",
  "Podatkovni portal",
  "Informacije o delovanju sistema on-line",
  "Elektronska gradiva (dokumenti)",
  "Tiskana gradiva",
  "INDOK knjižnica",
  "Zahteva za elektronski izvirnik dokumenta in potrditev skladnosti",
  "Povezave na sorodne strani",
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-col">
            <h2>Kontakt</h2>
            <p>
              Po telefonu ZZZS nudi splošne informacije o izvajanju obveznega
              zdravstvenega zavarovanja v poslovnem času:
              <br />
              <span className="highlight">
                Ponedeljek, torek in četrtek 8-15 / Sreda 8-17 / Petek 8-13
              </span>
            </p>
            <p>
              Informacije o konkretnem postopku lahko pridobite osebno v času
              uradnih ur:
              <br />
              <span className="highlight">
                Ponedeljek in torek 8-12 in 13-15 / Sreda 8-12 in 13-17 /
                Petek 8-13
              </span>
            </p>
          </div>

          <div className="footer-col">
            <p>
              Avtomatski telefonski odzivnik - splošno: 01 30 77 300
              <br />
              Avtomatski telefonski odzivnik - o delovanju ON-LINE sistema:
              01 30 77 440
            </p>
            <ul className="footer-links">
              <li>
                <a href="#">Telefoni in e-pošta ZZZS</a>
              </li>
              <li>
                <a href="#">Prijava suma goljufij</a>
              </li>
            </ul>
          </div>

          <div className="footer-badge">
            <FamilyFriendlyBadge />
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-columns">
          <div className="footer-col">
            <h2>O ZZZS</h2>
            <ul className="footer-links">
              {aboutLinks.map((label) => (
                <li key={label}>
                  <a href="#">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2>Področja</h2>
            <ul className="footer-links">
              {areaLinks.map((label) => (
                <li key={label}>
                  <a href="#">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2>Informacije in publikacije</h2>
            <ul className="footer-links">
              {infoLinks.map((label) => (
                <li key={label}>
                  <a href="#">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Zavod za zdravstveno zavarovanje Slovenije</span>
        <button
          type="button"
          className="footer-cookie"
          aria-label="Nastavitve piškotkov"
        >
          <Cookie size={18} strokeWidth={1.75} />
        </button>
        <nav className="footer-legal" aria-label="Pravne povezave">
          <a href="#">Kazalo strani</a>
          <a href="#">Pravna obvestila in varstvo zasebnosti</a>
          <a href="#">Izjava o dostopnosti</a>
          <a href="#">O avtorjih</a>
        </nav>
      </div>

      <button
        type="button"
        className="scroll-top"
        aria-label="Nazaj na vrh"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ChevronUp size={20} strokeWidth={2} />
      </button>
    </footer>
  );
}

export default Footer;
