import React from "react";
import {
  navBar,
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
import { useWindowManager } from "./hooks/useWindowManager";
import { LanguageProvider } from "./context/LanguageContext";

import WinTaskbar from "./components/WinTaskbar";
import HeroHeader from "./components/HeroHeader";
import BentoGrid from "./components/BentoGrid";

/* Scattered glossy bubbles: x/y in %, size in px, bob duration/delay in s */
const BUBBLES = [
  { x: 6, y: 62, size: 46, dur: 9, delay: 0 },
  { x: 12, y: 30, size: 22, dur: 11, delay: 2 },
  { x: 4, y: 14, size: 30, dur: 10, delay: 4 },
  { x: 90, y: 20, size: 54, dur: 12, delay: 1 },
  { x: 94, y: 48, size: 26, dur: 8, delay: 3 },
  { x: 86, y: 70, size: 38, dur: 10, delay: 5 },
  { x: 52, y: 88, size: 20, dur: 9, delay: 2.5 },
  { x: 30, y: 80, size: 32, dur: 11, delay: 1.5 },
  { x: 72, y: 84, size: 24, dur: 10, delay: 3.5 },
];

const AeroWallpaper = () => (
  <div className="win-wallpaper" aria-hidden="true">
    <svg className="aero-hills" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <defs>
        <linearGradient id="hill-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="hill-back-top" />
          <stop offset="1" className="hill-back-bottom" />
        </linearGradient>
        <linearGradient id="hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="hill-front-top" />
          <stop offset="1" className="hill-front-bottom" />
        </linearGradient>
      </defs>
      <path fill="url(#hill-back)" d="M0 170 C 260 90 520 110 760 150 S 1220 90 1440 130 V320 H0 Z" />
      <path fill="url(#hill-front)" d="M0 250 C 300 160 640 170 900 220 S 1300 200 1440 180 V320 H0 Z" />
      <path className="hill-sheen" d="M0 250 C 300 160 640 170 900 220 S 1300 200 1440 180" />
    </svg>
    {BUBBLES.map((b, i) => (
      <span
        key={i}
        className="aero-bubble"
        style={{
          left: `${b.x}%`,
          top: `${b.y}%`,
          width: b.size,
          height: b.size,
          animationDuration: `${b.dur}s`,
          animationDelay: `-${b.delay}s`,
        }}
      />
    ))}
  </div>
);

const Home = ({ windowManager }) => {
  return (
    <main className="win-desktop-area">
      {/* Hero Header — "Welcome" Window */}
      <HeroHeader mainBody={mainBody} about={about} />

      {/* Content Windows */}
      <BentoGrid
        about={about}
        skills={ryuskills}
        experiences={experiences}
        education={education}
        ryuprojects={ryuprojects}
        repos={repos}
        getInTouch={getInTouch}
        windowManager={windowManager}
      />
    </main>
  );
};

const App = () => {
  const { theme, toggleTheme } = useTheme();
  const windowManager = useWindowManager();

  return (
    <LanguageProvider>
      <div className="win-desktop-shell" data-theme={theme}>
        {/* Desktop Wallpaper Background */}
        <AeroWallpaper />

        {/* Windows Taskbar / Top Header */}
        <WinTaskbar
          theme={theme}
          toggleTheme={toggleTheme}
          windowManager={windowManager}
          profileImage={about.imageLink}
          profileName={`${mainBody.firstName} ${mainBody.nickname ? `(${mainBody.nickname})` : ""}`}
        />

        <Home windowManager={windowManager} />
      </div>
    </LanguageProvider>
  );
};

export default App;
