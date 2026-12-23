import React from "react";
import { motion } from "framer-motion";

/**
 * WinWindow — Option A ("Aero Crystal Dock") Translucent Optical Window Frame.
 * Pure visual framing for readable content with a clean crystal header strip
 * and zero fake controls or decorative pill clutter.
 */
const WinWindow = ({
  id,
  title,
  icon,
  children,
  className = "",
  revealDelay = 0,
}) => {
  return (
    <motion.section
      id={id}
      className={`win-window aero-reading-window ${className}`}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.32,
        delay: revealDelay / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="win-titlebar">
        <div className="win-titlebar-left">
          {icon && (
            <span className="win-titlebar-icon" aria-hidden="true">
              {React.isValidElement(icon)
                ? icon
                : typeof icon === "function"
                ? React.createElement(icon, { size: 15 })
                : icon}
            </span>
          )}
          <h2 className="win-titlebar-text">{title}</h2>
        </div>
      </div>

      <div className="win-body">{children}</div>
    </motion.section>
  );
};

export default WinWindow;
