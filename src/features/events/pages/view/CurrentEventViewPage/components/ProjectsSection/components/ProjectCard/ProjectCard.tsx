import React from "react";
import clsx from "clsx";
import type { CompactProjectViewItemData } from "@/features/projects/types/project.item.types";
import type { ProjectStatus } from "@/features/projects/types/project.types";
import MemberAvatars from "../MemberAvatars";
import styles from "./ProjectCard.module.scss";
import images from "@/shared/utils/ui/images/images";
import { FaRegCalendar } from "react-icons/fa";

const STATUS_CONFIG: Record<ProjectStatus, { label: string }> = {
  scheduled: { label: "Agendado" },
  in_progress: { label: "Em andamento" },
  incomplete: { label: "Incompleto" },
  presented: { label: "Apresentado" },
  not_presented: { label: "Não apresentado" },
};

// Alterna escuro/claro dentro da família vermelho-vinho
const GENERIC_GRADIENTS: Array<{ className: string; tone: "light" | "dark" }> =
  [
    { className: styles.gradientCrimson, tone: "dark" },
    { className: styles.gradientRose, tone: "light" },
    { className: styles.gradientWine, tone: "dark" },
    { className: styles.gradientBlush, tone: "light" },
  ];

export interface ProjectCardProps {
  project: CompactProjectViewItemData;
  index: number;
  leading?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  leading = false,
}) => {
  const statusConfig = project.status
    ? STATUS_CONFIG[project.status]
    : undefined;
  const gradient = leading
    ? { className: styles.gradientBrand, tone: "dark" as const }
    : GENERIC_GRADIENTS[index % GENERIC_GRADIENTS.length];
  const isGradientLight = gradient.tone === "light";

  return (
    <article
      className={clsx(styles.projectCard, gradient.className, {
        [styles.leading]: leading,
        [styles.toneLight]: isGradientLight,
      })}
    >
      <div className={styles.cardBackground} aria-hidden="true" />
      <div className={styles.cardWave} aria-hidden="true" />

      <div className={styles.watermarkWrap} aria-hidden="true">
        <div
          className={styles.watermarkIcon}
          style={
            {
              "--watermark-image": `url(${images.event_images.illustrations.event_project_folder_illustration})`,
            } as React.CSSProperties
          }
        />
      </div>

      {statusConfig && (
        <div className={styles.cardTop}>
          <span className={styles.badge}>
            {project.status === "scheduled" && <FaRegCalendar size={12} />}
            {statusConfig.label}
          </span>
        </div>
      )}

      <div className={styles.cardBody}>
        <h3 className={styles.projectName} title={project.name}>
          {project.name}
        </h3>
        {project.description && (
          <p className={styles.projectDescription}>{project.description}</p>
        )}

        <div className={styles.projectFooter}>
          <MemberAvatars
            project={project}
            size={leading ? 26 : 22}
            maxVisible={3}
            avatarVariant={isGradientLight ? "light" : "neutral"}
            labelVariant={isGradientLight ? "light" : "dark"}
          />
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
