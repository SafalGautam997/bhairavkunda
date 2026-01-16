import React from "react";
import { useTranslation } from "react-i18next";
import "./Footer.css";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <h3>BHAIRAV KUNDA</h3>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h4>{t("home.footer.company")}</h4>
            <ul>
              <li>{t("home.footer.aboutUs")}</li>
              <li>{t("home.footer.sustainability")}</li>
              <li>{t("home.footer.contact")}</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>{t("home.footer.products")}</h4>
            <ul>
              <li>{t("home.footer.springWater")}</li>
              <li>{t("home.footer.findStore")}</li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>{t("home.footer.connect")}</h4>
            <ul>
              <li>
                <a
                  href="https://www.facebook.com/p/Bhairabkunda-spring-water-pvtltd-100084533710767/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("home.footer.facebook")}
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/bhairab_kunda_spring_water/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("home.footer.instagram")}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>{t("home.footer.copyright")}</p>
      </div>
    </footer>
  );
};

export default Footer;
