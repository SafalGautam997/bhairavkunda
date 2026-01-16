import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import Footer from "../components/Footer";
import "./Contact.css";

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is a placeholder - in a real application, you'd send this data to a server
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <h1>{t("contact.title")}</h1>
        <p>{t("contact.subtitle")}</p>
      </div>

      <section className="contact-content">
        <div className="contact-info-section">
          <h2>{t("contact.getInTouch")}</h2>
          <p>{t("contact.getInTouchText")}</p>

          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon">
                <FontAwesomeIcon icon={faLocationDot} />
              </div>
              <div className="contact-text">
                <h3>{t("contact.location")}</h3>
                <p>{t("contact.locationText")}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FontAwesomeIcon icon={faPhone} />
              </div>
              <div className="contact-text">
                <h3>{t("contact.phone")}</h3>
                <p>{t("contact.phoneText")}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <div className="contact-text">
                <h3>{t("contact.email")}</h3>
                <p>{t("contact.emailText")}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-section">
          <h2>{t("contact.sendMessage")}</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">{t("contact.fullName")} *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder={t("contact.fullNamePlaceholder")}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">{t("contact.emailAddress")} *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder={t("contact.emailPlaceholder")}
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">{t("contact.subject")} *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder={t("contact.subjectPlaceholder")}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">{t("contact.message")} *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder={t("contact.messagePlaceholder")}
              ></textarea>
            </div>

            <button type="submit" className="submit-button">
              <FontAwesomeIcon icon={faPaperPlane} /> {t("contact.sendButton")}
            </button>
          </form>
        </div>
      </section>

      <section className="map-section">
        <h2>{t("contact.findUs")}</h2>
        <div className="map-placeholder">
          <FontAwesomeIcon icon={faLocationDot} className="map-icon" />
          <p>{t("contact.mapLocation")}</p>
          <p className="map-note">{t("contact.mapNote")}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
