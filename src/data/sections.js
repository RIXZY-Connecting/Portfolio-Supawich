import {
  FolderGit2,
  Briefcase,
  Cpu,
  User,
  GraduationCap,
  Github,
  Mail,
} from "lucide-react";

/**
 * Single source of truth for portfolio sections, navigation order,
 * Lucide icons, and localized TH/EN labels.
 */
export const PORTFOLIO_SECTIONS = [
  {
    id: "projects",
    icon: FolderGit2,
    label: "Projects",
    labelTh: "ผลงานเด่น",
    fullLabel: "Featured Projects",
    fullLabelTh: "ผลงานเด่น",
    mobileDock: true,
  },
  {
    id: "experience",
    icon: Briefcase,
    label: "Experience",
    labelTh: "ประสบการณ์",
    fullLabel: "Work Experience",
    fullLabelTh: "ประสบการณ์การทำงาน",
    mobileDock: true,
  },
  {
    id: "skills",
    icon: Cpu,
    label: "Skills",
    labelTh: "ทักษะ",
    fullLabel: "Technical Skills",
    fullLabelTh: "ทักษะและความสามารถ",
    mobileDock: true,
  },
  {
    id: "about",
    icon: User,
    label: "About",
    labelTh: "เกี่ยวกับ",
    fullLabel: "About Me",
    fullLabelTh: "เกี่ยวกับฉัน",
    mobileDock: false,
  },
  {
    id: "education",
    icon: GraduationCap,
    label: "Education",
    labelTh: "การศึกษา",
    fullLabel: "Education",
    fullLabelTh: "ประวัติการศึกษา",
    mobileDock: false,
  },
  {
    id: "repos",
    icon: Github,
    label: "Repos",
    labelTh: "GitHub",
    fullLabel: "GitHub Repositories",
    fullLabelTh: "โปรเจกต์บน GitHub",
    mobileDock: false,
  },
  {
    id: "contact",
    icon: Mail,
    label: "Contact",
    labelTh: "ติดต่อ",
    fullLabel: "Contact",
    fullLabelTh: "ติดต่อ",
    mobileDock: true,
  },
];

export const MOBILE_DOCK_SECTIONS = PORTFOLIO_SECTIONS.filter(
  (section) => section.mobileDock
);
