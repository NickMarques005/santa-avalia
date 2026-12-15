import React from "react";
import { Link } from "react-router-dom";
import { FaFolderOpen } from "react-icons/fa6";
import { projectViewPath } from "@/features/main/constants/publicProjectPaths";
import AwardBadge from "@/features/awards/components/AwardBadge";
import type { AwardIcon } from "@/features/awards/types/award.types";
import type { PublicAwardProject } from "@/features/projects/types/project.public.types";
import styles from "./AwardedProjectCard.module.scss";
import AwardedProjectDisciplines from "./AwardedProjectDisciplines";

/** Projeto premiado com todos os prêmios que ganhou no evento. */
export interface AwardedProject extends PublicAwardProject {
  awards: { id: string; name: string; icon: AwardIcon }[];
}

// Card da vitrine de premiados: capa, nome, prêmios e disciplinas — sem nota nem posição.
const AwardedProjectCard: React.FC<{ project: AwardedProject }> = ({ project }) => (
  <article className={styles.card}>
    <div className={styles.cover}>
      {project.avatarUrl ? (
        <img src={project.avatarUrl} alt="" className={styles.coverImage} loading="lazy" draggable={false} />
      ) : (
        <div className={styles.coverFallback}>
          <FaFolderOpen className={styles.coverIcon} aria-hidden />
        </div>
      )}
    </div>

    <div className={styles.body}>
      <h3 className={styles.title}>
        <Link to={projectViewPath(project.slug)} className={styles.titleLink} title={project.name}>
          {project.name}
        </Link>
      </h3>

      <div className={styles.awards}>
        {project.awards.map((award) => (
          <AwardBadge key={award.id} name={award.name} icon={award.icon} />
        ))}
      </div>

      <AwardedProjectDisciplines disciplines={project.disciplines} projectName={project.name} />
    </div>
  </article>
);

export default AwardedProjectCard;
