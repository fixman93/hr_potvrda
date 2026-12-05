import { Accessibility, Menu, Phone, Search } from "lucide-react";
import logo from "../assets/logo.svg";
import "./Header.css";

function Header() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skoči na glavno vsebino
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <a href="/" className="logo-link" aria-label="Domov">
            <img src={logo} alt="Logotip" className="logo" />
          </a>

          <div className="header-actions">
            <button type="button" className="icon-btn" aria-label="Iskanje">
              <Search size={20} strokeWidth={1.75} />
            </button>
            <span className="divider" aria-hidden="true" />
            <a href="tel:0130 77 300" className="phone-link">
              <Phone size={18} strokeWidth={1.75} />
              <span>01 30 77 300</span>
            </a>
            <button type="button" className="icon-btn" aria-label="Meni">
              <Menu size={20} strokeWidth={1.75} />
            </button>
            <button type="button" className="icon-btn" aria-label="Dostopnost">
              <Accessibility size={20} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
