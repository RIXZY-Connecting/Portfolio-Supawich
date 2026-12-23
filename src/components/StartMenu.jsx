import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Copy,
  Check,
  ArrowUp,
  X,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { PORTFOLIO_SECTIONS } from "../data/sections";

const StartMenu = ({
  isOpen,
  onClose,
  onNavigate,
  profileImage,
  profileName,
  email,
}) => {
  const { language, strings } = useLanguage();
  const [copied, setCopied] = useState(false);
  const tMenu = strings.startMenu || {};

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="start-backdrop"
            className="start-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            key="start-sheet"
            id="start-command-sheet"
            role="dialog"
            aria-label={language === "th" ? "เมนูคำสั่งด่วน" : "Command Menu"}
            className="start-menu liquid-glass-sheet"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Aero Glass User Header */}
            <div className="start-menu-user">
              {profileImage && (
                <img
                  src={profileImage}
                  alt={profileName || "Supawich"}
                  className="start-menu-avatar"
                  width="40"
                  height="40"
                />
              )}
              <div className="start-menu-user-info">
                <span className="start-menu-username">
                  {profileName || "Supawich"}
                </span>
                <span className="start-menu-role">
                  {strings.hero?.title || "Frontend Developer & IT Support"}
                </span>
              </div>
              <button
                type="button"
                className="start-menu-close-btn"
                onClick={onClose}
                aria-label={tMenu.close || "Close"}
              >
                <X size={15} />
              </button>
            </div>

            {/* Command Sheet Body */}
            <div className="start-menu-body">
              <div className="start-menu-left">
                <span className="start-menu-section-label">
                  {tMenu.sectionsTitle || (language === "th" ? "ไปยังส่วนต่างๆ" : "Sections")}
                </span>
                {PORTFOLIO_SECTIONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="start-menu-item"
                      onClick={() => onNavigate?.(item.id)}
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>
                        {language === "th" ? item.fullLabelTh : item.fullLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="start-menu-right">
                <span className="start-menu-section-label">
                  {tMenu.quickActions || (language === "th" ? "ทางลัดด่วน" : "Quick Actions")}
                </span>

                {email && (
                  <button
                    type="button"
                    className={`start-menu-copy-btn ${copied ? "is-copied" : ""}`}
                    onClick={handleCopyEmail}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span>
                      {copied
                        ? tMenu.copied || "Copied!"
                        : tMenu.copyEmail || "Copy Email"}
                    </span>
                  </button>
                )}

                <a
                  href="https://github.com/RIXZY-Connecting"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="start-menu-item start-menu-link"
                  onClick={onClose}
                >
                  <Github size={15} aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink size={12} className="start-menu-ext" aria-hidden="true" />
                </a>

                <a
                  href="https://www.linkedin.com/in/supawich-contact/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="start-menu-item start-menu-link"
                  onClick={onClose}
                >
                  <Linkedin size={15} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink size={12} className="start-menu-ext" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Footer */}
            <div className="start-menu-footer">
              <button
                type="button"
                className="start-menu-action"
                onClick={() => {
                  onClose?.();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <ArrowUp size={14} aria-hidden="true" />
                <span>
                  {tMenu.backToTop || (language === "th" ? "กลับด้านบน" : "Back to Top")}
                </span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default StartMenu;
