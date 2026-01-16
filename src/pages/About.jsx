import React from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMountain,
  faHandshake,
  faLeaf,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import Footer from "../components/Footer";
import "./About.css";

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="about-page">
      <div className="page-header">
        <h1>{t("about.title")}</h1>
        <p>{t("about.subtitle")}</p>
      </div>

      <section className="about-content">
        <div className="about-section">
          <div className="about-icon">
            <FontAwesomeIcon icon={faMountain} />
          </div>
          <h2>{t("about.ourStory")}</h2>
          <p>{t("about.ourStoryText1")}</p>
          <p>{t("about.ourStoryText2")}</p>
        </div>

        <div className="about-section">
          <div className="about-icon">
            <FontAwesomeIcon icon={faLeaf} />
          </div>
          <h2>{t("about.commitment")}</h2>
          <p>{t("about.commitmentText1")}</p>
          <p>{t("about.commitmentText2")}</p>
        </div>

        <div className="about-section">
          <div className="about-icon">
            <FontAwesomeIcon icon={faHeart} />
          </div>
          <h2>{t("about.community")}</h2>
          <p>{t("about.communityText")}</p>
        </div>

        <div className="about-section">
          <div className="about-icon">
            <FontAwesomeIcon icon={faHandshake} />
          </div>
          <h2>{t("about.promise")}</h2>
          <p>{t("about.promiseText")}</p>
        </div>
      </section>

      <section className="values-section">
        <h2>{t("about.values")}</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>{t("about.purity")}</h3>
            <p>{t("about.purityText")}</p>
          </div>
          <div className="value-card">
            <h3>{t("about.sustainability")}</h3>
            <p>{t("about.sustainabilityText")}</p>
          </div>
          <div className="value-card">
            <h3>{t("about.communityValue")}</h3>
            <p>{t("about.communityValueText")}</p>
          </div>
          <div className="value-card">
            <h3>{t("about.integrity")}</h3>
            <p>{t("about.integrityText")}</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
