import { CSSProperties } from "react";
import {
  LuCalendarCheck,
  LuCircleCheck,
  LuFileText,
  LuFolderOpen,
  LuGrip,
  LuLayers,
  LuNotebookText,
  LuScale,
} from "react-icons/lu";
import { resourceStatusToneColors } from "@/shared/constants/component/resource-status-tone.config";
import styles from "./ProjectsScene.module.scss";
import IllustrationBackdrop from "../../components/IllustrationBackdrop";
import BrowserWindow from "../../components/BrowserWindow";
import FloatingCard from "../../components/FloatingCard";
import InitialsAvatar from "../../../../../InitialsAvatar";
import FolderArt from "./components/FolderArt";
import {
  AVATAR_COLORS,
  PROJECTS_MOCK,
  ProjectCardMock,
} from "../../../../constants/showcaseIllustrationMocks";

const { url, title, tabs, activeTab, badges, featured, grid, checklist } = PROJECTS_MOCK;

const TAB_ICONS = [LuGrip, LuFolderOpen, LuScale, LuNotebookText];

// Mesmo verde do "concluído" dos badges de status do app
const SUCCESS = resourceStatusToneColors.success;
const successVars = { "--success-text": SUCCESS.text, "--success-bg": SUCCESS.bg } as CSSProperties;

const Team = ({ names, size }: { names: string[]; size: number }) => (
  <span className={styles.team}>
    {names.map((name, index) => (
      <InitialsAvatar key={name} name={name} color={AVATAR_COLORS[index % AVATAR_COLORS.length]} size={size} />
    ))}
  </span>
);

const Badges = ({ className }: { className?: string }) => (
  <span className={`${styles.badges} ${className ?? ""}`}>
    {badges.map((badge) => (
      <span key={badge} className={styles.badge}>
        <LuCircleCheck />
        {badge}
      </span>
    ))}
  </span>
);

const ProjectCard = ({ project }: { project: ProjectCardMock }) => {
  if (project.cover === "placeholder") {
    return (
      <div className={styles.placeholder}>
        <FolderArt width={58} />
      </div>
    );
  }

  return (
    <div className={styles.projectCard}>
      <div className={`${styles.projectCover} ${styles[project.cover]}`}>
        <FolderArt width={92} className={styles.coverFolder} />
      </div>
      {project.title && (
        <div className={styles.projectBody}>
          <Badges />
          <span className={styles.projectTitle}>{project.title}</span>
          {project.team && <Team names={project.team} size={30} />}
        </div>
      )}
    </div>
  );
};

// Projetos: grade de projetos do evento na janela, o projeto em destaque à
// esquerda e o checklist de publicação completo
const ProjectsScene = () => (
  <div className={styles.scene} style={successVars}>
    <IllustrationBackdrop />

    <BrowserWindow url={url} className={styles.window}>
      <div className={styles.content}>
        <span className={styles.title}>{title}</span>

        <div className={styles.tabs}>
          {tabs.map((tab, index) => {
            const Icon = TAB_ICONS[index];
            return (
              <span key={tab} className={`${styles.tab} ${tab === activeTab ? styles.tabActive : ""}`}>
                <Icon />
                {tab}
              </span>
            );
          })}
        </div>

        <div className={styles.grid}>
          {grid.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </BrowserWindow>

    <FloatingCard className={styles.featured} rotate={-5} order={0}>
      <div className={styles.featuredCover}>
        <FolderArt width={118} className={styles.featuredFolder} />
        <span className={styles.featuredTitle}>{featured.title}</span>
        <span className={styles.featuredSubtitle}>{featured.subtitle}</span>
        <span className={styles.discipline}>
          <LuLayers />
          {featured.discipline}
        </span>
        <Badges className={styles.featuredBadges} />
      </div>

      <div className={styles.featuredTeam}>
        <span className={styles.teamLabel}>Equipe</span>
        <Team names={featured.team} size={38} />
      </div>

      <div className={styles.featuredFooter}>
        <span className={styles.footerItem}>
          <LuFileText />
          {featured.forms} formulários vinculados
        </span>
        <span className={styles.footerDivider} />
        <span className={styles.footerItem}>
          <LuCalendarCheck />
          <span className={styles.footerLines}>
            <span>Apresentação</span>
            <span>{featured.presentation}</span>
          </span>
        </span>
      </div>
    </FloatingCard>

    <FloatingCard className={styles.checklist} order={1}>
      <span>Checklist de publicação</span>
      <span className={styles.progress} style={{ "--fill": `${checklist}%` } as CSSProperties}>
        <span className={styles.progressFill} />
      </span>
      <span className={styles.progressValue}>{checklist}%</span>
    </FloatingCard>
  </div>
);

export default ProjectsScene;
