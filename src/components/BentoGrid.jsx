import React from "react";
import { useLanguage } from "../context/LanguageContext";
import {
  AboutCard,
  SkillsCard,
  ExperienceCard,
  EducationCard,
  FeaturedProjectsCard,
  ContactCard,
} from "./BentoCards";
import GitHubRepos from "./GitHubRepos";
import WinWindow from "./WinWindow";
import {
  User,
  Cpu,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Github,
  Mail,
} from "lucide-react";

const BentoGrid = ({
  about,
  skills,
  experiences,
  education,
  ryuprojects,
  repos,
  getInTouch,
}) => {
  const { language, strings } = useLanguage();

  return (
    <div className="win-content-area">
      {/* ROW 1: Featured Projects */}
      {ryuprojects?.show && (
        <WinWindow
          id="projects"
          title={
            strings.projects?.title ||
            (language === "th" ? "ผลงานเด่น" : "Featured Projects")
          }
          icon={<FolderGit2 size={15} />}
          revealDelay={0}
        >
          <FeaturedProjectsCard ryuprojects={ryuprojects} />
        </WinWindow>
      )}

      {/* ROW 2: Work Experience (1.32fr) & Technical Skills (1fr) */}
      <div className="win-grid-row win-grid-exp-skills">
        {experiences?.show && (
          <WinWindow
            id="experience"
            title={
              strings.experience?.title ||
              (language === "th" ? "ประสบการณ์การทำงาน" : "Work Experience")
            }
            icon={<Briefcase size={15} />}
            revealDelay={0}
          >
            <ExperienceCard experiences={experiences} />
          </WinWindow>
        )}

        {skills?.show && (
          <WinWindow
            id="skills"
            title={
              strings.skills?.title ||
              (language === "th" ? "ทักษะและความสามารถ" : "Technical Skills")
            }
            icon={<Cpu size={15} />}
            revealDelay={60}
          >
            <SkillsCard skills={skills} />
          </WinWindow>
        )}
      </div>

      {/* ROW 3: About Me (1.18fr) & Education (1fr) */}
      <div className="win-grid-row win-grid-about-edu">
        {about?.show && (
          <WinWindow
            id="about"
            title={
              strings.about?.title ||
              (language === "th" ? "เกี่ยวกับฉัน" : "About Me")
            }
            icon={<User size={15} />}
            revealDelay={0}
          >
            <AboutCard about={about} />
          </WinWindow>
        )}

        {education?.show && (
          <WinWindow
            id="education"
            title={
              strings.education?.title ||
              (language === "th" ? "ประวัติการศึกษา" : "Education")
            }
            icon={<GraduationCap size={15} />}
            revealDelay={60}
          >
            <EducationCard education={education} />
          </WinWindow>
        )}
      </div>

      {/* ROW 4: GitHub Repositories */}
      {repos?.show && (
        <WinWindow
          id="repos"
          title={
            strings.repos?.title ||
            (language === "th" ? "โปรเจกต์บน GitHub" : "GitHub Repositories")
          }
          icon={<Github size={15} />}
          revealDelay={0}
        >
          <GitHubRepos reposConfig={repos} />
        </WinWindow>
      )}

      {/* ROW 5: Contact */}
      {getInTouch?.show && (
        <WinWindow
          id="contact"
          title={
            strings.contact?.title ||
            (language === "th" ? "ติดต่อ" : "Contact")
          }
          icon={<Mail size={15} />}
          revealDelay={0}
        >
          <ContactCard getInTouch={getInTouch} />
        </WinWindow>
      )}
    </div>
  );
};

export default BentoGrid;
