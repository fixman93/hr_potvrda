import { useState, type FormEvent } from "react";
import type { A1Certificate } from "../data/certificates";
import { readEmbeddedParams, resolveCertificate } from "../lib/certificateLink";
import nbrA1 from "../assets/nbrA1.png";
import pinA1 from "../assets/pinA1.png";
import "../App.css";

type Status = "idle" | "valid" | "invalid";

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}

// Captured once, at page load, so later URL rewrites (from submitting the
// form with a different pin/nbr) never change what counts as "embedded".
const embeddedParams = readEmbeddedParams(window.location.search);
const initialParams = { pin: embeddedParams.pin, nbr: embeddedParams.nbr };

function VerifyPage() {
  const [pin, setPin] = useState(initialParams.pin);
  const [nbr, setNbr] = useState(initialParams.nbr);
  const [status, setStatus] = useState<Status>(() => {
    if (!initialParams.pin || !initialParams.nbr) return "idle";
    return resolveCertificate(
      initialParams.pin,
      initialParams.nbr,
      embeddedParams,
    )
      ? "valid"
      : "invalid";
  });
  const [result, setResult] = useState<A1Certificate | undefined>(() =>
    initialParams.pin && initialParams.nbr
      ? resolveCertificate(initialParams.pin, initialParams.nbr, embeddedParams)
      : undefined,
  );

  const runCheck = (pinValue: string, nbrValue: string) => {
    if (!pinValue || !nbrValue) {
      setStatus("idle");
      setResult(undefined);
      return;
    }
    const found = resolveCertificate(pinValue, nbrValue, embeddedParams);
    setResult(found);
    setStatus(found ? "valid" : "invalid");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = new URL(window.location.href);
    url.searchParams.set("pin", pin.trim());
    url.searchParams.set("nbr", nbr.trim());
    window.history.replaceState(null, "", url.toString());
    runCheck(pin, nbr);
  };

  return (
    <>
      <nav className="breadcrumb-bar" aria-label="Navigacija">
        <div className="breadcrumb-inner">
          <a href="#">Informacije in storitve za zavarovane osebe</a>
          <span aria-hidden="true">›</span>
          <a href="#">e-Storitve ZZZS</a>
          <span aria-hidden="true">›</span>
          <span className="current">Preverjanje veljavnosti potrdila A1</span>
        </div>
      </nav>

      <main className="content-container" id="main-content">
        <h1 className="page-title">Preverjanje veljavnosti potrdila A1</h1>

        <p>
          Delodajalec, ki napoti delavca na delo v drugo državo EU ali eno od
          držav Švica, Liechtenstein, Islandija ali Norveška, mora pri ZZZS
          zanj pridobiti <strong>potrdilo A1</strong>, s katerim delavec v
          drugi državi dokazuje, da je v času napotitve{" "}
          <strong>vključen v socialno zavarovanje</strong> v Sloveniji.
        </p>

        <p>Preverite, če je vaše potrdilo veljavno.</p>

        <p>
          Vpišite <strong>številko potrdila</strong> in{" "}
          <strong>osebno identifikacijsko številko</strong> in kliknite na gumb{" "}
          <strong>Preveri</strong>.
        </p>

        <p>
          Če potrdilo z navedenima številkama obstaja, se vam bodo prikazali
          značilni podatki potrdila. Preverite, če se ujemajo s tistimi, ki so
          navedeni na vašem potrdilu. Če se podatki ne ujemajo, potrdilo ni
          veljavno.
        </p>

        <form onSubmit={handleSubmit} className="a1-form">
          <div className="field-group">
            <label htmlFor="nbr">Številka potrdila:</label>
            <input
              id="nbr"
              type="text"
              value={nbr}
              onChange={(e) => setNbr(e.target.value)}
              required
            />
            <p className="hint">
              (Številka potrdila je navedena na vrhu prve strani potrdila A1)
            </p>
          </div>

          <div className="sample-badge" aria-hidden="true">
            <img src={nbrA1} alt="" className="sample-badge-img" />
          </div>

          <div className="field-group">
            <label htmlFor="pin">Osebna identifikacijska številka:*</label>
            <input
              id="pin"
              type="text"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              required
            />
            <p className="hint">
              (Osebna identifikacijska številka je navedena v polju 1.1 na
              potrdilu A1)
            </p>
          </div>

          <div className="sample-table" aria-hidden="true">
            <img src={pinA1} alt="" className="sample-table-img" />
          </div>

          <button type="submit" className="verify-btn">
            Preveri
          </button>
        </form>

        {status !== "idle" && (
          <>
            <div className={`result-banner ${status}`}>
              {status === "valid"
                ? "Potrdilo A1 je veljavno."
                : "Potrdilo z vnesenima številkama ni najdeno ali ni veljavno."}
            </div>

            {status === "valid" && result && (
              <>
                <h2 className="section-title">Podatki na potrdilu</h2>
                <table className="cert-table">
                  <tbody>
                    <tr>
                      <td>Prvi znak priimka imetnika potrdila (polje 1.2):</td>
                      <td>{result.lastNameInitial}</td>
                    </tr>
                    <tr>
                      <td>Prvi znak imena imetnika potrdila (polje 1.3):</td>
                      <td>{result.firstNameInitial}</td>
                    </tr>
                    <tr>
                      <td>Dan rojstva imetnika potrdila (polje 1.5):</td>
                      <td>{result.birthDay}</td>
                    </tr>
                    <tr>
                      <td>Datum začetka (polje 2.2):</td>
                      <td>{formatDate(result.periodStart)}</td>
                    </tr>
                    <tr>
                      <td>Datum konca (polje 2.3):</td>
                      <td>{formatDate(result.periodEnd)}</td>
                    </tr>
                    <tr>
                      <td>Kraj izdaje potrdila (polje 6.3):</td>
                      <td>{result.issuePlace}</td>
                    </tr>
                    <tr>
                      <td>Datum izdaje potrdila (polje 6.10):</td>
                      <td>{formatDate(result.issueDate)}</td>
                    </tr>
                  </tbody>
                </table>

                <h2 className="section-title">
                  Spremembe obdobja veljavnosti potrdila A1
                </h2>
                <div className="cert-changes-wrap">
                  <table className="cert-changes">
                    <thead>
                      <tr>
                        <th>Začetek obdobja</th>
                        <th>Konec obdobja</th>
                        <th>Datum dogodka</th>
                        <th>Vrsta dogodka</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{formatDate(result.periodStart)}</td>
                        <td>{formatDate(result.periodEnd)}</td>
                        <td>{formatDate(result.issueDate)}</td>
                        <td>Izdaja potrdila A1</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </>
        )}

        <p className="qr-note">
          Če je na zadnji strani vašega potrdila natisnjena QR koda, lahko do
          istih informacij pridete tako, da na mobilni napravi zajamete kodo, ki
          vas usmeri na to spletno stran in vam avtomatično pokaže značilne
          podatke o potrdilu.
        </p>
      </main>
    </>
  );
}

export default VerifyPage;
