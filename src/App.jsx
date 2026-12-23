import React from "react";
import { MotionConfig } from "framer-motion";
import { ArrowUp } from "lucide-react";
import {
  mainBody,
  about,
  repos,
  getInTouch,
  education,
  experiences,
  ryuprojects,
  ryuskills,
} from "./data/config";
import { useTheme } from "./hooks/useTheme";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";

import WinTaskbar from "./components/WinTaskbar";
import HeroHeader from "./components/HeroHeader";
import BentoGrid from "./components/BentoGrid";
import AeroWallpaper from "./components/AeroWallpaper";

const AeroFooter = () => {
  const { language, strings } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="aero-footer">
      <div className="aero-footer-inner liquid-glass-chrome">
        <span className="aero-footer-copy">
          © {year} {mainBody.firstName} {mainBody.lastName}
        </span>
        <button
          type="button"
          className="aero-footer-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={13} aria-hidden="true" />
          <span>
            {language === "th"
              ? "กลับด้านบน"
              : (strings.footer?.backToTop || "Back to top").replace(/\s*↑$/, "")}
          </span>
        </button>
      </div>
    </footer>
  );
};

const Home = () => (
  <main className="win-desktop-area">
    <HeroHeader mainBody={mainBody} about={about} />
    <BentoGrid
      about={about}
      skills={ryuskills}
      experiences={experiences}
      education={education}
      ryuprojects={ryuprojects}
      repos={repos}
      getInTouch={getInTouch}
    />
    <AeroFooter />
  </main>
);

const App = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="win-desktop-shell" data-theme={theme}>
          <AeroWallpaper />

          <WinTaskbar
            theme={theme}
            toggleTheme={toggleTheme}
            profileImage={about.imageLink}
            profileName={`${mainBody.firstName}${mainBody.nickname ? ` (${mainBody.nickname})` : ""}`}
            email={getInTouch.email}
          />

          <Home />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
};

export default App;
