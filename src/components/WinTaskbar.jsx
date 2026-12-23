import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Globe, Sun, Moon } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { PORTFOLIO_SECTIONS, MOBILE_DOCK_SECTIONS } from "../data/sections";
import StartMenu from "./StartMenu";

const DROPLET_SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 36,
  mass: 0.72,
};

/**
 * WinTaskbar — Top Floating Liquid Glass Dock (Desktop) +
 * Compact Top Bar & Bottom Floating Glass Dock (Mobile < 768px).
 */
const WinTaskbar = ({
  theme,
  toggleTheme,
  profileImage,
  profileName,
  email,
}) => {
  const { language, toggleLanguage } = useLanguage();
  const [startOpen, setStartOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [activeSection, setActiveSection] = useState(PORTFOLIO_SECTIONS[0].id);

  const dockRef = useRef(null);
  const startOrbRef = useRef(null);
  const rafRef = useRef(null);

  // Prevents IntersectionObserver from overwriting activeSection mid-scroll during button taps
  const navLockRef = useRef({
    active: false,
    timer: null,
  });

  const releaseNavLock = useCallback(() => {
    if (navLockRef.current.timer) {
      clearTimeout(navLockRef.current.timer);
      navLockRef.current.timer = null;
    }
    navLockRef.current.active = false;
  }, []);

  const handleCloseStart = useCallback(() => {
    setStartOpen(false);
    startOrbRef.current?.focus({ preventScroll: true });
  }, []);

  // Live Bangkok clock (GMT+7)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const bangkokTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Bangkok",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(now);
      setCurrentTime(bangkokTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  // Release scroll-spy lock immediately if user manually scrolls or touches the page
  useEffect(() => {
    const onManualInput = () => {
      if (navLockRef.current.active) {
        releaseNavLock();
      }
    };
    const onScrollEnd = () => {
      if (navLockRef.current.active) {
        releaseNavLock();
      }
    };

    window.addEventListener("wheel", onManualInput, { passive: true });
    window.addEventListener("touchmove", onManualInput, { passive: true });
    window.addEventListener("scrollend", onScrollEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onManualInput);
      window.removeEventListener("touchmove", onManualInput);
      window.removeEventListener("scrollend", onScrollEnd);
      releaseNavLock();
    };
  }, [releaseNavLock]);

  // Track active section in viewport via IntersectionObserver
  useEffect(() => {
    const sectionIds = PORTFOLIO_SECTIONS.map((s) => s.id);
    const visibleRatios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        });

        // Do not yank active droplet while programmatic smooth-scroll is in flight
        if (navLockRef.current.active) return;

        let bestId = null;
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        threshold: [0.08, 0.25, 0.5],
        rootMargin: "-80px 0px -35% 0px",
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Cleanup any pending rAF on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Desktop pointer-tracked specular caustic sheen (--mx, --my via rAF)
  const handlePointerMove = useCallback((e) => {
    if (e.pointerType !== "mouse") return;
    const dock = dockRef.current;
    if (!dock) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = dock.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      dock.style.setProperty("--mx", `${x}px`);
      dock.style.setProperty("--my", `${y}px`);
      dock.style.setProperty("--glint-opacity", "1");
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const dock = dockRef.current;
    if (dock) {
      dock.style.setProperty("--glint-opacity", "0");
    }
  }, []);

  // Deterministic section jump with cancellable scroll-spy lock (zero flicker)
  const handleNavigate = useCallback(
    (id) => {
      releaseNavLock();
      navLockRef.current.active = true;
      setActiveSection(id);

      const el = document.getElementById(id);
      if (el) {
        const dockHeight = dockRef.current?.getBoundingClientRect().height || 54;
        const offset = dockHeight + 24;
        const targetY = Math.max(
          0,
          el.getBoundingClientRect().top + window.scrollY - offset
        );
        const reduceMotion = window.matchMedia?.(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
          top: targetY,
          behavior: reduceMotion ? "auto" : "smooth",
        });

        navLockRef.current.timer = setTimeout(
          releaseNavLock,
          reduceMotion ? 60 : 850
        );
      } else {
        releaseNavLock();
      }
    },
    [releaseNavLock]
  );

  // Listen for cross-component navigation jumps (e.g., Hero CTA buttons)
  useEffect(() => {
    const onExternalNavigate = (e) => {
      const targetId = e.detail?.id;
      if (targetId) {
        handleNavigate(targetId);
      }
    };
    window.addEventListener("portfolio:navigate", onExternalNavigate);
    return () =>
      window.removeEventListener("portfolio:navigate", onExternalNavigate);
  }, [handleNavigate]);

  // Close Start Sheet first, then start smooth scroll on the next frame (avoids mobile composite tear)
  const handleStartNavigate = useCallback(
    (id) => {
      setStartOpen(false);
      requestAnimationFrame(() => {
        handleNavigate(id);
      });
    },
    [handleNavigate]
  );

  return (
    <>
      {/* Liquid Glass Command Sheet */}
      <StartMenu
        isOpen={startOpen}
        onClose={handleCloseStart}
        onNavigate={handleStartNavigate}
        profileImage={profileImage}
        profileName={profileName}
        email={email}
      />

      {/* Top Floating Liquid Glass Dock (Desktop) / Compact Floating Top Bar (Mobile) */}
      <header className="aero-dock-wrapper" role="banner">
        <div
          ref={dockRef}
          className="aero-dock liquid-glass-chrome"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          {/* Left: Frutiger Aero Start Orb + Mobile Brand Title */}
          <div className="dock-left">
            <motion.button
              ref={startOrbRef}
              type="button"
              className={`dock-start-orb ${startOpen ? "is-open" : ""}`}
              onClick={() => setStartOpen((prev) => !prev)}
              whileTap={{ scale: 0.92 }}
              aria-label={
                language === "th"
                  ? "เปิดเมนูคำสั่ง"
                  : "Open Start Command Menu"
              }
              aria-expanded={startOpen}
              aria-controls="start-command-sheet"
              title="Start"
            >
              <span className="dock-start-orb-icon" aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <rect x="1.5" y="1.5" width="5.8" height="5.8" rx="1.4" />
                  <rect x="8.7" y="1.5" width="5.8" height="5.8" rx="1.4" />
                  <rect x="1.5" y="8.7" width="5.8" height="5.8" rx="1.4" />
                  <rect x="8.7" y="8.7" width="5.8" height="5.8" rx="1.4" />
                </svg>
              </span>
            </motion.button>

            <a
              href="#top"
              className="dock-mobile-brand"
              onClick={(e) => {
                e.preventDefault();
                releaseNavLock();
                setActiveSection(PORTFOLIO_SECTIONS[0].id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Supawich
            </a>
          </div>

          {/* Center: Section Navigation Pills (Desktop) */}
          <nav
            className="dock-nav"
            aria-label={
              language === "th" ? "เมนูนำทางหลัก" : "Primary navigation"
            }
          >
            {PORTFOLIO_SECTIONS.map((section) => {
              const SectionIcon = section.icon;
              const label = language === "th" ? section.labelTh : section.label;
              const isActive = activeSection === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  className={`dock-nav-pill ${isActive ? "is-active" : ""}`}
                  onClick={() => handleNavigate(section.id)}
                  aria-current={isActive ? "location" : undefined}
                >
                  {isActive && (
                    <motion.span
                      layout="position"
                      layoutId="dock-droplet"
                      className="dock-droplet"
                      transition={DROPLET_SPRING}
                      aria-hidden="true"
                    />
                  )}
                  <span className="dock-nav-pill-content">
                    <SectionIcon size={14} aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: Compact System Capsule (Language + Theme + Live Bangkok Clock) */}
          <div className="dock-systray">
            <motion.button
              type="button"
              onClick={toggleLanguage}
              whileTap={{ scale: 0.94 }}
              className="systray-pill-btn systray-lang"
              aria-label={`Switch to ${language === "en" ? "Thai" : "English"}`}
              title={
                language === "en" ? "เปลี่ยนเป็นภาษาไทย" : "Switch to English"
              }
            >
              <Globe size={13} aria-hidden="true" />
              <span className="systray-lang-code">{language.toUpperCase()}</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={toggleTheme}
              whileTap={{ scale: 0.94 }}
              className="systray-pill-btn systray-theme"
              aria-label={`Switch to ${
                theme === "dark" ? "Daylight Aero" : "Dark Aero"
              } mode`}
              title={theme === "dark" ? "Daylight Aero" : "Night Aero"}
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </motion.button>

            <div className="systray-divider" aria-hidden="true" />

            <div className="systray-clock" title="Bangkok Time (GMT+7)">
              <span className="systray-clock-time">{currentTime}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Liquid Glass Dock (< 768px) */}
      <nav
        className="mobile-bottom-dock liquid-glass-chrome"
        aria-label={language === "th" ? "แถบนำทางด่วน" : "Quick navigation"}
      >
        {MOBILE_DOCK_SECTIONS.map((section) => {
          const SectionIcon = section.icon;
          const label = language === "th" ? section.labelTh : section.label;
          const isActive = activeSection === section.id;

          return (
            <button
              key={section.id}
              type="button"
              className={`mobile-dock-btn ${isActive ? "is-active" : ""}`}
              onClick={() => handleNavigate(section.id)}
              aria-current={isActive ? "location" : undefined}
            >
              {isActive && (
                <motion.span
                  layout="position"
                  layoutId="mobile-dock-droplet"
                  className="mobile-dock-droplet"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={DROPLET_SPRING}
                  aria-hidden="true"
                />
              )}
              <span className="mobile-dock-btn-inner">
                <SectionIcon size={18} aria-hidden="true" />
                <span className="mobile-dock-label">{label}</span>
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default WinTaskbar;
