import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import LanguageToggle from "./LanguageToggle.jsx";
import logo from "../assets/logo.png";
import "./Navbar.css";

const Navbar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo-container" onClick={closeMenu}>
          <img src={logo} alt="Bhairabkunda" className="navbar-logo-img" />
          <span className="navbar-logo-text">BHAIRAV KUNDA</span>
        </Link>

        <div className="nav-right-mobile">
          <div className="language-toggle-mobile">
            <LanguageToggle />
          </div>
          <div className="menu-icon" onClick={toggleMenu}>
            <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
          </div>
        </div>

        <div className="nav-right">
          <ul className="nav-menu-desktop">
            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={closeMenu}>
                {t("nav.home")}
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link" onClick={closeMenu}>
                {t("nav.about")}
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/products" className="nav-link" onClick={closeMenu}>
                {t("nav.products")}
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link" onClick={closeMenu}>
                {t("nav.contact")}
              </Link>
            </li>
            <li className="nav-item language-item">
              <LanguageToggle />
            </li>
          </ul>
        </div>

        {/* Mobile Menu - Outside of nav-right so it's not hidden */}
        <ul className={isOpen ? "nav-menu-mobile active" : "nav-menu-mobile"}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={closeMenu}>
              {t("nav.home")}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={closeMenu}>
              {t("nav.about")}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/products" className="nav-link" onClick={closeMenu}>
              {t("nav.products")}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link" onClick={closeMenu}>
              {t("nav.contact")}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
