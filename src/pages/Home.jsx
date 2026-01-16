import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWater,
  faMountain,
  faLeaf,
  faHeart,
  faFlask,
  faUsers,
  faHandHoldingWater,
  faRecycle,
} from "@fortawesome/free-solid-svg-icons";
import Footer from "../components/Footer";
import bannerPlaceholder from "../assets/banner.jpg";
import videoSource from "../assets/bhairavkunda.mp4";
import whoWeAreImg from "../assets/whoweare.jpg";
import sustainabilityImg from "../assets/sustainability.jpg";
import "./Home.css";

const Home = () => {
  const { t } = useTranslation();
  const [videoError, setVideoError] = useState(false);

  return (
    <div className="home">
      {/* Hero Banner Section */}
      <section className="hero-banner">
        <img
          src={bannerPlaceholder}
          alt="Bhairav Kunda Alpine Spring Water"
          className="banner-image"
        />
      </section>

      {/* Find Our Source Section */}
      <section className="find-source-section">
        <div className="video-container">
          {!videoError ? (
            <video
              controls
              className="intro-video"
              onError={() => setVideoError(true)}
            >
              <source src={videoSource} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="video-placeholder">
              <FontAwesomeIcon
                icon={faWater}
                className="video-placeholder-icon"
              />
              <p>Video not available</p>
            </div>
          )}
        </div>
        <div className="source-content">
          <h2>{t("home.findSource")}</h2>
          <button className="cta-button">{t("home.learnMore")}</button>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="who-we-are-section">
        <div className="section-container">
          <div className="text-content">
            <h2 className="section-title">{t("home.whoWeAre")}</h2>
            <p className="section-text">{t("home.whoWeAreText")}</p>
          </div>
          <div className="image-content">
            <img
              src={whoWeAreImg}
              alt="Who We Are"
              className="section-image"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div className="placeholder-image" style={{ display: "none" }}>
              <FontAwesomeIcon icon={faMountain} className="placeholder-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Our Water Special */}
      <section className="special-water-section">
        <h2 className="section-title">{t("home.waterSpecial")}</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faMountain} />
            </div>
            <h3>{t("home.protectedSource")}</h3>
            <p>{t("home.protectedSourceText")}</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faFlask} />
            </div>
            <h3>{t("home.bpaFree")}</h3>
            <p>{t("home.bpaFreeText")}</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faWater} />
            </div>
            <h3>{t("home.bottledAtSource")}</h3>
            <p>{t("home.bottledAtSourceText")}</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faLeaf} />
            </div>
            <h3>{t("home.naturalWater")}</h3>
            <p>{t("home.naturalWaterText")}</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faHeart} />
            </div>
            <h3>{t("home.ourPeople")}</h3>
            <p>{t("home.ourPeopleText")}</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FontAwesomeIcon icon={faRecycle} />
            </div>
            <h3>{t("home.microFiltered")}</h3>
            <p>{t("home.microFilteredText")}</p>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="sustainability-section">
        <div className="section-container">
          <div className="image-content">
            <img
              src={sustainabilityImg}
              alt="Sustainability"
              className="section-image"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div className="placeholder-image" style={{ display: "none" }}>
              <FontAwesomeIcon
                icon={faHandHoldingWater}
                className="placeholder-icon"
              />
            </div>
          </div>
          <div className="text-content">
            <h2 className="section-title accent">{t("home.sustainability")}</h2>
            <p className="section-text">{t("home.sustainabilityText")}</p>
            <button className="cta-button">{t("home.learnMore")}</button>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="water-obsessed-section">
        <div className="obsessed-content">
          <h2>{t("home.commitment")}</h2>
          <p>{t("home.commitmentText")}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
