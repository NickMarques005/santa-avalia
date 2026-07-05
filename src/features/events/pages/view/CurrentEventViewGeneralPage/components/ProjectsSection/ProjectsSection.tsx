import React from "react";
import styles from "./ProjectsSection.module.scss";
import { TbFolderFilled, TbFoldersFilled } from "react-icons/tb";
import type { CompactProjectViewItemData } from "@/shared/types/features/project/project.item.types";
import type { ProjectStatus } from "@/shared/types/features/project/project.types";

interface ProjectsSectionProps {
  projects?: CompactProjectViewItemData[];
  total?: number;
}

const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  draft: { label: "Rascunho", className: "statusDraft" },
  submitted: { label: "Submetido", className: "statusSubmitted" },
  presented: { label: "Apresentado", className: "statusPresented" },
  not_presented: { label: "Não apresentado", className: "statusNotPresented" },
};

const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects = [],
  total,
}) => {
  const resolvedTotal = total ?? projects.length;
  const extraCount = Math.max(0, resolvedTotal - projects.length);

  if (resolvedTotal === 0) return null;

  return (
    <section
      className={styles.projectsWrapper}
      aria-labelledby="event-projects-title"
    >
      <div className={styles.sectionHeader}>
        <div className={styles.headerLeft}>
          <div className={styles.headerIconBox} aria-hidden="true">
            <TbFoldersFilled size={24} />
          </div>

          <div className={styles.headerText}>
            <h2 id="event-projects-title" className={styles.sectionTitle}>
              Projetos do evento
            </h2>
            <p className={styles.sectionSubtitle}>
              Uma visão compacta dos projetos vinculados a este evento.
            </p>
          </div>
        </div>

        <div
          className={styles.projectsCountPill}
          aria-label={`${resolvedTotal} projetos registrados`}
        >
          <span>{resolvedTotal}</span>
          <span>{resolvedTotal === 1 ? "projeto registrado" : "projetos registrados"}</span>
        </div>
      </div>

      <div className={styles.projectsGrid} role="list">
        {projects.map((project) => {
          const statusConfig = project.status
            ? STATUS_CONFIG[project.status]
            : undefined;

          const imageUrl = project.avatarUrl ?? null;

          return (
            <article
              key={project.id}
              className={styles.projectCard}
              role="listitem"
            >
              <div className={styles.projectThumb}>
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt=""
                    className={styles.projectImage}
                    loading="lazy"
                  />
                ) : (
                  <div className={styles.projectFallback} aria-hidden="true">
                    <TbFolderFilled size={24} />
                  </div>
                )}

                {statusConfig && (
                  <span
                    className={`${styles.statusBadge} ${styles[statusConfig.className]}`}
                  >
                    {statusConfig.label}
                  </span>
                )}
              </div>

              <div className={styles.projectBody}>
                <h3 className={styles.projectName} title={project.name}>
                  {project.name}
                </h3>
              </div>
            </article>
          );
        })}

        {extraCount > 0 && (
          <article
            className={`${styles.projectCard} ${styles.moreCard}`}
            role="listitem"
          >
            <div className={styles.moreThumb} aria-hidden="true">
              <TbFolderFilled size={38} />
            </div>

            <div className={styles.projectBody}>
              <div className={styles.moreCount}>+{extraCount}</div>
              <div className={styles.moreLabel}>
                {extraCount === 1 ? "projeto adicional" : "projetos adicionais"}
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
