import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import {
  Layers,
  GraduationCap,
  Send,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ExternalLink,
  ArrowRight,
  Calendar,
  Clock,
  Building2,
  Code,
  Palette,
  Film,
  Github,
  Linkedin,
  Terminal,
  Wrench,
  Brain,
  Zap,
  GitBranch,
  PenTool,
  Rocket,
  Globe,
  Sparkles,
} from "lucide-react";

const TAB_SPRING = {
  type: "spring",
  stiffness: 400,
  damping: 32,
  mass: 0.75,
};

/** Lucide icon lookup for skill items that use icon names */
const skillIconMap = {
  code: Code,
  robot: Rocket,
  brain: Brain,
  terminal: Terminal,
  "code-branch": GitBranch,
  bolt: Zap,
  "paper-plane": Send,
  "pen-nib": PenTool,
  tools: Wrench,
};

/** Lucide icon lookup for social cards */
const socialIconMap = {
  "fab fa-linkedin": Linkedin,
  "fab fa-github": Github,
};

/** Parse a clean display host or project label for the Aero Crystal Browser Bar */
const formatBrowserLabel = (proj) => {
  if (!proj.url) return proj.name;
  try {
    const parsed = new URL(proj.url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host.includes("github.com") || host.includes("linkedin.com")) {
      return proj.name;
    }
    return host;
  } catch {
    return proj.name;
  }
};

/**
 * About Card — Clean readable copy + Liquid Glass identity tags
 */
export const AboutCard = ({ about }) => {
  const { strings } = useLanguage();
  const tAbout = strings.about;
  const rawMessage = tAbout.message || about.message;
  const paragraphs = Array.isArray(rawMessage)
    ? rawMessage
    : typeof rawMessage === "string"
    ? rawMessage.split("\n\n")
    : [rawMessage];

  return (
    <div className="win-card-content">
      <div className="win-about-text">
        {paragraphs.map((para, idx) => (
          <p key={idx} className="win-about-p">
            {para}
          </p>
        ))}
      </div>

      <div className="win-about-tags">
        <span className="win-tag">
          <GraduationCap size={14} aria-hidden="true" />
          {tAbout.tags?.kmutnb || "KMUTNB '26"}
        </span>
        <span className="win-tag">
          <MapPin size={14} aria-hidden="true" />
          {tAbout.tags?.location || "จันทบุรี, ประเทศไทย"}
        </span>
        <span className="win-tag">
          <Code size={14} aria-hidden="true" />
          {tAbout.tags?.frontendDev || "Frontend Dev"}
        </span>
        {tAbout.tags?.itSupport && (
          <span className="win-tag">
            <Wrench size={14} aria-hidden="true" />
            {tAbout.tags.itSupport}
          </span>
        )}
        {tAbout.tags?.aiWorkflow && (
          <span className="win-tag">
            <Sparkles size={14} aria-hidden="true" />
            {tAbout.tags.aiWorkflow}
          </span>
        )}
        <span className="win-tag">
          <Palette size={14} aria-hidden="true" />
          {tAbout.tags?.uiUx || "UI / UX Design"}
        </span>
        {tAbout.tags?.mediaEditing && (
          <span className="win-tag">
            <Film size={14} aria-hidden="true" />
            {tAbout.tags.mediaEditing}
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * Skills Card — Liquid Glass Droplet Tab Bar + Crystal Skill Tiles
 */
export const SkillsCard = ({ skills }) => {
  const { strings } = useLanguage();
  const tSkills = strings.skills;

  const categories = skills.categories
    ? skills.categories.map((cat) => ({
        ...cat,
        label:
          cat.id === "techStack"
            ? tSkills.tabTech || cat.label
            : cat.id === "creativeMedia"
            ? tSkills.tabCreative || cat.label
            : tSkills.tabTools || cat.label,
      }))
    : [{ label: tSkills.tabTools, icon: "tools", data: skills.data }];

  const [activeTab, setActiveTab] = useState(0);
  const activeCategory = categories[activeTab] || categories[0];

  const tabIconMap = {
    "fas fa-tools": Wrench,
    "fas fa-layer-group": Layers,
    "fas fa-film": Film,
  };

  return (
    <div className="win-card-content">
      {categories.length > 1 && (
        <div className="win-tab-bar" role="tablist" aria-label={tSkills.title}>
          {categories.map((cat, idx) => {
            const TabIcon = tabIconMap[cat.icon] || Layers;
            const isSelected = activeTab === idx;
            return (
              <button
                key={cat.id || idx}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`win-tab-btn ${isSelected ? "active" : ""}`}
                onClick={() => setActiveTab(idx)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-tab-droplet"
                    className="skills-tab-droplet"
                    transition={TAB_SPRING}
                    aria-hidden="true"
                  />
                )}
                <span className="win-tab-btn-inner">
                  <TabIcon size={13} aria-hidden="true" />
                  <span>{cat.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="win-tab-counter">
        {activeCategory.data.length} {tSkills.toolsSuffix}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="win-skills-grid"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          role="tabpanel"
        >
          {activeCategory.data.map((skill, idx) => (
            <div key={`${activeTab}-${idx}`} className="win-skill-item">
              {skill.img ? (
                <img
                  src={skill.img}
                  alt={skill.text}
                  className="win-skill-icon"
                  loading="lazy"
                  decoding="async"
                  width="28"
                  height="28"
                />
              ) : (
                (() => {
                  const SkillIcon = skillIconMap[skill.icon] || Code;
                  return (
                    <span
                      className="win-skill-icon-svg"
                      style={{ color: skill.color || "var(--win-accent)" }}
                    >
                      <SkillIcon size={26} aria-hidden="true" />
                    </span>
                  );
                })()
              )}
              <span className="win-skill-name">{skill.text}</span>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/**
 * Experience Card — Aero Aqua Glass Timeline Spine
 */
export const ExperienceCard = ({ experiences }) => {
  const { strings } = useLanguage();
  const tExp = strings.experience;

  const entries = (tExp.items || experiences.data).map((item, idx) => ({
    ...experiences.data[idx],
    ...item,
  }));

  return (
    <div className="win-card-content">
      <div className="win-timeline">
        {entries.map((exp, idx) => {
          let displayDate = exp.date;
          let displayDuration = exp.duration || exp.hours;

          if (!displayDuration && displayDate && displayDate.includes("·")) {
            const parts = displayDate.split("·").map((s) => s.trim());
            displayDate = parts[0];
            displayDuration = parts.slice(1).join(" · ");
          }

          return (
            <div key={idx} className="win-timeline-row">
              <div className="win-timeline-spine" aria-hidden="true">
                <div
                  className={`win-timeline-dot ${
                    idx === 0 ? "win-timeline-dot--active" : ""
                  }`}
                />
              </div>
              <div className="win-timeline-entry">
                {exp.companylogo && (
                  <img
                    src={exp.companylogo}
                    alt={exp.company}
                    className="win-timeline-logo"
                    loading="lazy"
                    decoding="async"
                    width="40"
                    height="40"
                  />
                )}
                <div className="win-timeline-body">
                  <div className="win-timeline-header">
                    <span className="win-timeline-role">{exp.role}</span>
                    <div className="win-timeline-badges">
                      {displayDate && (
                        <span className="win-badge">
                          <Calendar size={11} aria-hidden="true" />
                          {displayDate}
                        </span>
                      )}
                      {displayDuration && (
                        <span className="win-badge win-badge-accent">
                          <Clock size={11} aria-hidden="true" />
                          {displayDuration}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="win-timeline-company">{exp.company}</span>
                  {(exp.type || exp.location) && (
                    <div className="win-timeline-meta">
                      {exp.type && (
                        <span className="win-meta-pill">
                          <Building2 size={12} aria-hidden="true" />
                          {exp.type}
                        </span>
                      )}
                      {exp.location && (
                        <span className="win-meta-pill">
                          <MapPin size={12} aria-hidden="true" />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  )}
                  {Array.isArray(exp.description) ? (
                    <ul className="win-timeline-list">
                      {exp.description.map((line, dIdx) => (
                        <li key={dIdx}>{line}</li>
                      ))}
                    </ul>
                  ) : exp.description ? (
                    <p className="win-timeline-desc">{exp.description}</p>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Education Card — Aero Aqua Glass Timeline Spine
 */
export const EducationCard = ({ education }) => {
  const { strings } = useLanguage();
  const tEdu = strings.education;

  const entries = (tEdu.items || education.data).map((item, idx) => ({
    ...education.data[idx],
    ...item,
  }));

  return (
    <div className="win-card-content">
      <div className="win-timeline">
        {entries.map((edu, idx) => (
          <div key={idx} className="win-timeline-row">
            <div className="win-timeline-spine" aria-hidden="true">
              <div
                className={`win-timeline-dot ${
                  idx === 0 ? "win-timeline-dot--active" : ""
                }`}
              />
            </div>
            <div className="win-timeline-entry">
              {edu.companylogo && (
                <img
                  src={edu.companylogo}
                  alt={edu.institution}
                  className="win-timeline-logo"
                  loading="lazy"
                  decoding="async"
                  width="40"
                  height="40"
                />
              )}
              <div className="win-timeline-body">
                <div className="win-timeline-header">
                  <span className="win-timeline-role">{edu.institution}</span>
                  <div className="win-timeline-badges">
                    {edu.date && (
                      <span className="win-badge">
                        <Calendar size={11} aria-hidden="true" />
                        {edu.date}
                      </span>
                    )}
                    {edu.gpa && (
                      <span className="win-badge win-badge-accent">
                        {tEdu.gpaLabel || "GPA"} {edu.gpa}
                      </span>
                    )}
                  </div>
                </div>
                <span className="win-timeline-company">
                  {edu.role} · {edu.department}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Featured Projects Card — Authentic Aero Crystal Browser Bar & Full Action CTAs
 */
export const FeaturedProjectsCard = ({ ryuprojects }) => {
  const { language, strings } = useLanguage();
  const tProj = strings.projects;

  const entries = (tProj.items || ryuprojects.data).map((item, idx) => ({
    ...ryuprojects.data[idx],
    ...item,
  }));

  return (
    <div className="win-card-content">
      <div className="win-projects-z-list">
        {entries.map((proj, idx) => {
          const isReverse = idx % 2 === 1;
          const isPortrait = proj.orientation === "portrait";
          const isLiveSite = Boolean(proj.url && proj.url.includes("chprolling.com"));
          const isGithub = Boolean(proj.url && proj.url.includes("github.com"));
          const browserLabel = formatBrowserLabel(proj);

          const techTags = proj.tag
            ? proj.tag
                .split(/[·•|]/)
                .map((t) => t.trim())
                .filter(Boolean)
            : [];

          const actionLabel = isLiveSite
            ? tProj.viewLive ||
              (language === "th" ? "เปิดดูเว็บไซต์" : "Visit Website")
            : isGithub
            ? tProj.viewGithub ||
              (language === "th" ? "ดูโค้ดบน GitHub" : "View on GitHub")
            : tProj.viewDetails ||
              (language === "th" ? "ดูรายละเอียด" : "View Details");

          return (
            <article
              key={idx}
              className={`win-project-z-card ${
                isReverse ? "win-project-z-card--reverse" : ""
              }`}
            >
              {/* Media Showcase Column */}
              <div className="win-project-z-media">
                {isPortrait ? (
                  <div className="win-project-phone-frame">
                    <div className="win-phone-notch" aria-hidden="true" />
                    <img
                      src={proj.img}
                      alt={proj.name}
                      className="win-project-phone-img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ) : (
                  <div className="win-project-browser-frame">
                    {/* Clean Aero Crystal Browser Bar (no decorative status pills) */}
                    <div className="win-project-browser-bar" aria-hidden="true">
                      <span className="aero-browser-address">
                        <Globe size={11} className="aero-browser-globe" />
                        <span className="aero-browser-host">{browserLabel}</span>
                      </span>
                      {proj.url && (
                        <ExternalLink size={11} className="aero-browser-ext" />
                      )}
                    </div>
                    <img
                      src={proj.img}
                      alt={proj.name}
                      className="win-project-browser-img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
              </div>

              {/* Content Column */}
              <div className="win-project-z-content">
                <div className="win-project-title-row">
                  <h3 className="win-project-name">{proj.name}</h3>
                  {proj.badge && (
                    <span className="win-project-kind">· {proj.badge}</span>
                  )}
                </div>

                {techTags.length > 0 && (
                  <div className="win-project-tags">
                    {techTags.map((tech, tIdx) => (
                      <span key={tIdx} className="win-project-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <p className="win-project-info">{proj.info}</p>

                {proj.highlights && proj.highlights.length > 0 && (
                  <ul className="win-project-highlights">
                    {proj.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="win-project-highlight-item">
                        <span className="win-highlight-dot" aria-hidden="true">
                          •
                        </span>
                        <span className="win-highlight-text">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {proj.url && (
                  <div className="win-project-footer">
                    <motion.a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.97 }}
                      className={`win-project-action-btn ${
                        isLiveSite ? "win-project-action-btn--live" : ""
                      }`}
                    >
                      {isGithub ? (
                        <Github size={13} aria-hidden="true" />
                      ) : isLiveSite ? (
                        <Globe size={13} aria-hidden="true" />
                      ) : null}
                      <span>{actionLabel}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </motion.a>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Contact Card — Glass Contact Grid + Frutiger Aero Green Gel Copy Feedback
 */
export const ContactCard = ({ getInTouch }) => {
  const { strings } = useLanguage();
  const tContact = strings.contact;

  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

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
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(getInTouch.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="win-card-content win-contact-content">
      {/* Contact Header */}
      <div className="win-contact-header">
        <h3 className="win-contact-headline">
          {tContact.headline}{" "}
          <span className="win-contact-accent">{tContact.headlineAccent}</span>{" "}
          {tContact.headlineEnd}
        </h3>
        <p className="win-contact-subtitle">
          {tContact.message || getInTouch.message}
        </p>

        {/* Live Bangkok Time Capsule */}
        <div className="win-contact-time">
          <span className="win-status-dot" aria-hidden="true" />
          <span>{tContact.timeLabel}</span>
          <span className="win-time-sep" aria-hidden="true">
            ·
          </span>
          <span className="win-time-value">{currentTime}</span>
          <span className="win-time-tz">GMT+7</span>
        </div>
      </div>

      {/* Contact Grid */}
      <div className="win-contact-grid">
        {/* Email */}
        <div className="win-contact-item win-contact-primary">
          <div className="win-contact-icon-wrap" aria-hidden="true">
            <Mail size={20} />
          </div>
          <div className="win-contact-body">
            <span className="win-contact-label">{tContact.emailLabel}</span>
            <span className="win-contact-value">{getInTouch.email}</span>
          </div>
          <div className="win-contact-actions">
            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileTap={{ scale: 0.96 }}
              className={`win-action-btn ${copied ? "copied" : ""}`}
              title="Copy email"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? tContact.copiedBtn : tContact.copyBtn}</span>
            </motion.button>
            <motion.a
              href={`mailto:${getInTouch.email}`}
              whileTap={{ scale: 0.96 }}
              className="win-action-btn win-action-primary"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>{tContact.sendBtn}</span>
            </motion.a>
          </div>
        </div>

        {/* Phone */}
        {getInTouch.phone && (
          <div className="win-contact-item">
            <div className="win-contact-icon-wrap" aria-hidden="true">
              <Phone size={20} />
            </div>
            <div className="win-contact-body">
              <span className="win-contact-label">{tContact.phoneLabel}</span>
              <span className="win-contact-value">{getInTouch.phone}</span>
            </div>
            <a href={`tel:${getInTouch.phone}`} className="win-action-btn">
              <Phone size={13} aria-hidden="true" />
              <span>{tContact.callBtn}</span>
            </a>
          </div>
        )}

        {/* Location */}
        {getInTouch.location && (
          <div className="win-contact-item">
            <div className="win-contact-icon-wrap" aria-hidden="true">
              <MapPin size={20} />
            </div>
            <div className="win-contact-body">
              <span className="win-contact-label">
                {tContact.locationLabel}
              </span>
              <span className="win-contact-value">
                {tContact.timeLabel || getInTouch.location}
              </span>
            </div>
          </div>
        )}

        {/* Socials */}
        {getInTouch.socials &&
          getInTouch.socials.map((social, idx) => {
            const SocialIcon = socialIconMap[social.icon] || Github;
            return (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                className="win-contact-item win-contact-social"
              >
                <div className="win-contact-icon-wrap" aria-hidden="true">
                  <SocialIcon size={20} />
                </div>
                <div className="win-contact-body">
                  <span className="win-contact-label">{social.name}</span>
                  <span className="win-contact-value">{social.handle}</span>
                </div>
                <span className="win-contact-arrow" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </a>
            );
          })}
      </div>
    </div>
  );
};
