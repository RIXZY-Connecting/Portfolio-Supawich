import React from "react";
import { Minus, Square } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useLanguage } from "../context/LanguageContext";

/**
 * WinWindow — Reusable Windows-style window wrapper.
 * XP mode: gradient blue title bar
 * Win7 Aero mode: glass translucent title bar
 * Uses IntersectionObserver for smooth scroll-reveal animations.
 */
const WinWindow = ({
  id,
  title,
  icon,
  children,
  isActive,
  onFocus,
  zIndex = 10,
  className = "",
  revealDelay = 0,
  isMinimized = false,
  onMinimize,
  onRestore,
}) => {
  const revealRef = useScrollReveal({ threshold: 0.06 });
  const { language } = useLanguage();
  const bodyId = `${id}-body`;
  const label = isMinimized
    ? language === "th" ? `ขยาย ${title}` : `Restore ${title}`
    : language === "th" ? `ย่อ ${title}` : `Minimize ${title}`;

  return (
    <div
      ref={revealRef}
      className={`win-window win-scroll-reveal ${isMinimized ? "is-minimized" : ""} ${className}`}
      style={{ zIndex, transitionDelay: `${revealDelay}ms` }}
      onMouseDown={() => onFocus?.(id)}
      id={id}
    >
      {/* Title Bar */}
      <div className="win-titlebar">
        <div className="win-titlebar-left">
          {icon && (
            <span className="win-titlebar-icon">
              {React.isValidElement(icon)
                ? icon
                : typeof icon === "function"
                ? React.createElement(icon, { size: 14 })
                : icon}
            </span>
          )}
          <h2 className="win-titlebar-text">{title}</h2>
        </div>
        {onMinimize && (
          <div className="win-titlebar-controls">
            <button
              type="button"
              className="win-ctrl-btn"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={() => (isMinimized ? onRestore(id) : onMinimize(id))}
              aria-expanded={!isMinimized}
              aria-controls={bodyId}
              aria-label={label}
              title={label}
            >
              {isMinimized ? <Square size={9} strokeWidth={2.5} /> : <Minus size={11} strokeWidth={3} />}
            </button>
          </div>
        )}
      </div>

      {/* Window Body */}
      <div className="win-body" id={bodyId} hidden={isMinimized}>
        {children}
      </div>
    </div>
  );
};

export default WinWindow;
