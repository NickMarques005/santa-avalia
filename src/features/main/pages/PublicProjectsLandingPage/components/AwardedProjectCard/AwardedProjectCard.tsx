import React from "react";
import { Link } from "react-router-dom";
import { FaFolderOpen } from "react-icons/fa6";
import { projectViewPath } from "@/features/main/constants/publicProjectPaths";
import AwardBadge from "@/features/awards/components/AwardBadge";
import images from "@/shared/utils/ui/images/images";
import type { AwardIcon } from "@/features/awards/types/award.types";
import type { PublicAwardProject } from "@/features/projects/types/project.public.types";
import styles from "./AwardedProjectCard.module.scss";
import AwardedProjectDisciplines from "./AwardedProjectDisciplines";

const MEDAL_ILLUSTRATION = images.main_images.illustration.project_common_medal_illustration;
const COVER_FALLBACK_BACKGROUND = images.main_images.illustration.award_project_fallback_background_illustration;
const coverFallbackStyle = { "--cover-fallback-url": `url("${COVER_FALLBACK_BACKGROUND}")` } as React.CSSProperties;

/** Projeto premiado com todos os prêmios que ganhou no evento. */
export interface AwardedProject extends PublicAwardProject {
  awards: { id: string; name: string; icon: AwardIcon }[];
}

// Card da vitrine de premiados: capa, nome, prêmios e disciplinas — sem nota nem posição. A medalha é de
// participação/honra (a mesma para todo premiado), não de colocação.
const AwardedProjectCard: React.FC<{ project: AwardedProject }> = ({ project }) => (
  <article className={styles.card}>
    <div className={styles.cover}>
      {project.avatarUrl ? (
        <img src={project.avatarUrl} alt="" className={styles.coverImage} loading="lazy" draggable={false} />
      ) : (
        <div className={styles.coverFallback} style={coverFallbackStyle}>
          <FaFolderOpen className={styles.coverIcon} aria-hidden />
        </div>
      )}
    </div>

    <span className={styles.medal} aria-hidden>
      <span
        className={styles.medalInner}
        style={{ "--medal-url": `url("${MEDAL_ILLUSTRATION}")` } as React.CSSProperties}
      >
        <img src={MEDAL_ILLUSTRATION} alt="" className={styles.medalImage} loading="lazy" draggable={false} />
      </span>
    </span>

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
