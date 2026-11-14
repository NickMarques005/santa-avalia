import React from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { FaFolderOpen, FaStar } from "react-icons/fa6";
import { LuClipboardList } from "react-icons/lu";
import { projectViewPath } from "@/features/main/constants/publicProjectPaths";
import images from "@/shared/utils/ui/images/images";
import styles from "./RankingProjectCard.module.scss";
import { RankingProjectCardProps } from "./types";
import RankingProjectDisciplines from "./RankingProjectDisciplines";

const ILLUSTRATIONS = images.main_images.illustration;

// Pódio com medalha própria (já traz o número); do 4º em diante vai a medalha comum + selo com a posição.
const PODIUM = {
  1: { tier: "gold", medal: ILLUSTRATIONS.project_gold_medal_illustration },
  2: { tier: "silver", medal: ILLUSTRATIONS.project_silver_medal_illustration },
  3: { tier: "bronze", medal: ILLUSTRATIONS.project_copper_medal_illustration },
} as const;

const formatGrade = (value: number) =>
  value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const RankingProjectCard: React.FC<RankingProjectCardProps> = ({ project }) => {
  const podium = PODIUM[project.rank as keyof typeof PODIUM];
  const tier = podium?.tier ?? "common";
  const evaluations = project.evaluationsCount ?? 0;

  return (
    <article className={clsx(styles.card, styles[tier])}>
      <div className={styles.medal}>
        <img
          src={podium?.medal ?? ILLUSTRATIONS.project_common_medal_illustration}
          alt=""
          className={styles.medalImage}
          loading="lazy"
          draggable={false}
        />
        {!podium && <span className={styles.medalRank}>{project.rank}</span>}
      </div>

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
            <span className={styles.srOnly}>{project.rank}º lugar: </span>
            {project.name}
          </Link>
        </h3>

        <div className={styles.stats}>
          <span className={styles.stat}>
            <FaStar className={styles.starIcon} aria-hidden />
            <strong className={styles.grade}>
              {project.avgGrade != null ? formatGrade(project.avgGrade) : "—"}
            </strong>
            {project.maxScore != null && <span className={styles.muted}>/ {project.maxScore}</span>}
          </span>

          <span className={styles.statDivider} aria-hidden />

          <span className={styles.stat}>
            <LuClipboardList className={styles.statIcon} aria-hidden />
            <span className={styles.muted}>
              {evaluations} {evaluations === 1 ? "avaliação" : "avaliações"}
            </span>
          </span>
        </div>

        <RankingProjectDisciplines disciplines={project.disciplines ?? []} projectName={project.name} />
      </div>
    </article>
  );
};

export default RankingProjectCard;
