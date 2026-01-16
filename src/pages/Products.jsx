import React from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBottleWater,
  faBoxOpen,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import Footer from "../components/Footer";
import "./Products.css";

const Products = () => {
  const { t } = useTranslation();

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>{t("products.title")}</h1>
        <p>{t("products.subtitle")}</p>
      </div>

      <section className="products-intro">
        <div className="intro-content">
          <h2>{t("products.intro")}</h2>
          <p>{t("products.introText")}</p>
        </div>
      </section>

      <section className="products-grid-section">
        <div className="product-card large">
          <div className="product-icon">
            <FontAwesomeIcon icon={faBottleWater} />
          </div>
          <h3>{t("products.bottle500ml")}</h3>
          <p>{t("products.bottle500mlDesc")}</p>
          <ul>
            <li>{t("products.single")}</li>
            <li>{t("products.pack24")}</li>
          </ul>
        </div>

        <div className="product-card large">
          <div className="product-icon">
            <FontAwesomeIcon icon={faBottleWater} />
          </div>
          <h3>{t("products.bottle1L")}</h3>
          <p>{t("products.bottle1LDesc")}</p>
          <ul>
            <li>{t("products.single")}</li>
            <li>{t("products.pack12")}</li>
          </ul>
        </div>

        <div className="product-card large">
          <div className="product-icon">
            <FontAwesomeIcon icon={faBottleWater} />
          </div>
          <h3>2 {t("products.bottle1L")}</h3>
          <p>{t("products.bottle1LDesc")}</p>
          <ul>
            <li>{t("products.single")}</li>
            <li>{t("products.pack6")}</li>
          </ul>
        </div>

        <div className="product-card large">
          <div className="product-icon">
            <FontAwesomeIcon icon={faBottleWater} />
          </div>
          <h3>{t("products.bottle5L")}</h3>
          <p>{t("products.bottle5LDesc")}</p>
          <ul>
            <li>{t("products.individual")}</li>
            <li>{t("products.handles")}</li>
            <li>{t("products.resealable")}</li>
          </ul>
        </div>
      </section>

      <section className="features-section">
        <h2>{t("products.features")}</h2>
        <div className="features-list">
          <div className="feature-item">
            <FontAwesomeIcon icon={faBoxOpen} className="feature-icon" />
            <h4>{t("products.bpaFree")}</h4>
            <p>{t("products.bpaFreeText")}</p>
          </div>
          <div className="feature-item">
            <FontAwesomeIcon icon={faTruck} className="feature-icon" />
            <h4>{t("products.availability")}</h4>
            <p>{t("products.availabilityText")}</p>
          </div>
          <div className="feature-item">
            <FontAwesomeIcon icon={faBottleWater} className="feature-icon" />
            <h4>{t("products.sealedAtSource")}</h4>
            <p>{t("products.sealedAtSourceText")}</p>
          </div>
        </div>
      </section>

      <section className="bulk-orders">
        <h2>{t("products.bulkOrders")}</h2>
        <p>{t("products.bulkText")}</p>
        <button className="contact-button">{t("products.contactBulk")}</button>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
