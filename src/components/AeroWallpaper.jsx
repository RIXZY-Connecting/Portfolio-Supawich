import React from "react";

/* 3 subtle, asymmetric peripheral orbs (no symmetric ears flanking the Hero) */
const CRYSTAL_ORBS = [
  { x: 6, y: 74, size: 42, dur: 17, delay: 1, depth: "far" },
  { x: 93, y: 58, size: 52, dur: 19, delay: 4, depth: "far" },
  { x: 84, y: 86, size: 28, dur: 15, delay: 2.5, depth: "near" },
];

/* Soft out-of-focus background bokeh circles for optical depth behind Liquid Glass */
const BOKEH_DISCS = [
  { x: 18, y: 26, size: 190 },
  { x: 76, y: 22, size: 240 },
  { x: 52, y: 54, size: 280 },
  { x: 24, y: 78, size: 210 },
];

/**
 * AeroWallpaper — Multi-layered Frutiger Aero + Liquid Glass Optical World.
 * Layer 0.1: Atmospheric sky dome (CSS gradient tokens)
 * Layer 0.2: Sunbeam lens flare & optical refraction arcs
 * Layer 0.3: Sweeping Aero Glass aurora ribbons with caustic edge strokes
 * Layer 0.4: 3-tier atmospheric Bliss horizon hills with mist depth
 * Layer 0.5: Soft bokeh discs + 5 sculpted 3D crystal water orbs
 */
const AeroWallpaper = () => (
  <div className="win-wallpaper" aria-hidden="true">
    {/* Soft sunlight / aurora radial mist */}
    <div className="aero-atmosphere-glow" />

    {/* Out-of-focus optical bokeh depth field */}
    <div className="aero-bokeh-layer">
      {BOKEH_DISCS.map((disc, idx) => (
        <span
          key={idx}
          className="aero-bokeh-disc"
          style={{
            left: `${disc.x}%`,
            top: `${disc.y}%`,
            width: disc.size,
            height: disc.size,
          }}
        />
      ))}
    </div>

    {/* Sweeping Aero Glass Aurora Ribbons + Optical Prism Rings */}
    <svg
      className="aero-aurora-svg"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Ribbon 1: Wide upper sunlit cyan-white glass silk */}
        <linearGradient id="aero-ribbon-1" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" className="ribbon-1-start" />
          <stop offset="48%" className="ribbon-1-mid" />
          <stop offset="100%" className="ribbon-1-end" />
        </linearGradient>

        {/* Ribbon 2: Flowing aqua-emerald refractive band */}
        <linearGradient id="aero-ribbon-2" x1="0%" y1="60%" x2="100%" y2="20%">
          <stop offset="0%" className="ribbon-2-start" />
          <stop offset="52%" className="ribbon-2-mid" />
          <stop offset="100%" className="ribbon-2-end" />
        </linearGradient>

        {/* Ribbon 3: Crisp upper-right crystal light sweep */}
        <linearGradient id="aero-ribbon-3" x1="15%" y1="0%" x2="95%" y2="85%">
          <stop offset="0%" className="ribbon-3-start" />
          <stop offset="55%" className="ribbon-3-mid" />
          <stop offset="100%" className="ribbon-3-end" />
        </linearGradient>

        {/* Optical sun flare bloom */}
        <radialGradient id="aero-sun-flare" cx="50%" cy="50%" r="50%">
          <stop offset="0%" className="flare-core" />
          <stop offset="35%" className="flare-mid" />
          <stop offset="100%" className="flare-edge" />
        </radialGradient>

        {/* Specular caustic edge stroke gradient */}
        <linearGradient id="aero-caustic-stroke" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="32%" stopColor="white" stopOpacity="0.65" />
          <stop offset="68%" stopColor="#B8F6FF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Upper-left luminous sunlight / bioluminescent corona */}
      <circle cx="210" cy="130" r="340" fill="url(#aero-sun-flare)" />

      {/* Concentric optical crystal lens rings */}
      <circle cx="210" cy="130" r="190" className="aero-lens-ring aero-lens-ring--inner" />
      <circle cx="210" cy="130" r="315" className="aero-lens-ring aero-lens-ring--outer" />

      {/* Sweeping Glass Ribbon 1 (primary Vista/Liquid Glass wave) */}
      <path
        fill="url(#aero-ribbon-1)"
        d="M-120 690 C 180 510 470 590 790 380 C 1060 202 1260 110 1560 165 L 1560 330 C 1270 285 1040 375 765 545 C 455 735 170 675 -120 820 Z"
      />
      <path
        className="aero-ribbon-edge"
        stroke="url(#aero-caustic-stroke)"
        d="M-120 690 C 180 510 470 590 790 380 C 1060 202 1260 110 1560 165"
      />

      {/* Sweeping Glass Ribbon 2 (secondary emerald-aqua wave) */}
      <path
        fill="url(#aero-ribbon-2)"
        d="M-140 530 C 210 385 520 515 860 320 C 1120 170 1320 235 1560 185 L 1560 280 C 1310 345 1095 295 835 450 C 500 650 200 505 -140 625 Z"
      />
      <path
        className="aero-ribbon-edge aero-ribbon-edge--soft"
        stroke="url(#aero-caustic-stroke)"
        d="M-140 530 C 210 385 520 515 860 320 C 1120 170 1320 235 1560 185"
      />

      {/* Sweeping Glass Ribbon 3 (subtle upper counter-arc) */}
      <path
        fill="url(#aero-ribbon-3)"
        d="M280 -40 C 560 165 890 115 1190 305 C 1320 388 1435 415 1560 390 L 1560 475 C 1410 500 1280 465 1135 375 C 845 195 520 245 190 25 Z"
      />
    </svg>

    {/* 3-Tier Atmospheric Bliss Horizon Hills */}
    <svg
      className="aero-hills"
      viewBox="0 0 1440 340"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="hill-far-top" />
          <stop offset="100%" className="hill-far-bottom" />
        </linearGradient>
        <linearGradient id="hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="hill-mid-top" />
          <stop offset="100%" className="hill-mid-bottom" />
        </linearGradient>
        <linearGradient id="hill-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="hill-near-top" />
          <stop offset="100%" className="hill-near-bottom" />
        </linearGradient>
      </defs>

      {/* Distant misty aqua ridge */}
      <path
        fill="url(#hill-far)"
        d="M0 150 C 240 82 540 128 840 94 C 1090 66 1285 102 1440 124 V340 H0 Z"
      />
      {/* Mid sunlit meadow slope */}
      <path
        fill="url(#hill-mid)"
        d="M0 218 C 310 132 620 156 920 202 C 1155 238 1320 176 1440 162 V340 H0 Z"
      />
      <path
        className="hill-sheen hill-sheen--mid"
        d="M0 218 C 310 132 620 156 920 202 C 1155 238 1320 176 1440 162"
      />
      {/* Foreground lush Aero curve */}
      <path
        fill="url(#hill-near)"
        d="M0 278 C 280 214 590 228 910 264 C 1160 292 1325 248 1440 232 V340 H0 Z"
      />
      <path
        className="hill-sheen hill-sheen--near"
        d="M0 278 C 280 214 590 228 910 264 C 1160 292 1325 248 1440 232"
      />
    </svg>

    {/* 5 Sculpted 3D Crystal Water Orbs */}
    {CRYSTAL_ORBS.map((orb, idx) => (
      <span
        key={idx}
        className={`aero-bubble aero-bubble--${orb.depth}`}
        style={{
          left: `${orb.x}%`,
          top: `${orb.y}%`,
          width: orb.size,
          height: orb.size,
          animationDuration: `${orb.dur}s`,
          animationDelay: `-${orb.delay}s`,
        }}
      />
    ))}

    {/* Subtle atmospheric horizon veil for crisp dock/card legibility */}
    <div className="aero-horizon-veil" />
  </div>
);

export default AeroWallpaper;
