import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Download, Send, Monitor } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const iconMap = {
  "fa-github": Github,
  "fa-linkedin": Linkedin,
};

const HeroHeader = ({ mainBody, about }) => {
  const { language, strings } = useLanguage();
  const hero = strings.hero || {};

  const handleJump = (e, targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent("portfolio:navigate", { detail: { id: targetId } })
      );
    }
  };

  return (
    <section className="win-hero-section" id="top">
      <motion.div
        className="win-hero-card aero-reading-window"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Translucent Optical Crystal Top Strip */}
        <div className="win-hero-titlebar">
          <div className="win-titlebar-left">
            <span className="win-titlebar-icon" aria-hidden="true">
              <Monitor size={15} />
            </span>
            <span className="win-titlebar-text">
              {hero.welcomeTitle ||
                (language === "th"
                  ? "ยินดีต้อนรับ — Supawich's Portfolio"
                  : "Welcome — Supawich's Portfolio")}
            </span>
          </div>
        </div>

        {/* Aero Milk Glass Hero Body */}
        <div className="win-hero-body">
          <div className="win-hero-top">
            <div className="win-hero-left">
              {/* Crystal Lens Avatar Frame */}
              <div className="win-hero-avatar">
                <div className="crystal-lens-frame">
                  <img
                    src={about.imageLink}
                    alt={`${mainBody.firstName} ${mainBody.lastName}`}
                    className="win-hero-avatar-img"
                    width="128"
                    height="158"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Identity & Copy */}
              <div className="win-hero-info">
                <h1 className="win-hero-name">
                  {mainBody.firstName}{" "}
                  <span className="win-hero-name-accent">
                    {mainBody.lastName || mainBody.nickname}
                  </span>
                </h1>

                <p className="win-hero-title">{hero.title || mainBody.title}</p>
                <p className="win-hero-tagline">{hero.bio || mainBody.bio}</p>
              </div>
            </div>

            {/* Action Buttons & Glass Social Orbs */}
            <div className="win-hero-actions">
              <div className="win-hero-socials">
                {mainBody.icons.map((icon, idx) => {
                  const IconComponent = iconMap[icon.image] || Github;
                  return (
                    <motion.a
                      key={idx}
                      href={icon.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="win-social-btn"
                      title={icon.name || "Social Link"}
                      aria-label={icon.name || "Social Link"}
                      whileTap={{ scale: 0.94 }}
                    >
                      <IconComponent size={19} aria-hidden="true" />
                    </motion.a>
                  );
                })}
              </div>

              <div className="win-hero-cta">
                <motion.a
                  href="#contact"
                  onClick={(e) => handleJump(e, "contact")}
                  className="win-btn-primary aero-gel-btn"
                  whileTap={{ scale: 0.97 }}
                >
                  <Send size={15} aria-hidden="true" />
                  <span>{hero.contactMe}</span>
                </motion.a>

                {about.resume && (
                  <motion.a
                    href={about.resume}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="win-btn-secondary liquid-glass-btn"
                    whileTap={{ scale: 0.97 }}
                  >
                    <Download size={15} aria-hidden="true" />
                    <span>{hero.downloadCv}</span>
                  </motion.a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroHeader;
