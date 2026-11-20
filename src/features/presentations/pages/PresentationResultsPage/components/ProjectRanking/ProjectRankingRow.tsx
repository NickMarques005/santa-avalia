import React from "react";
import clsx from "clsx";
import { LuTriangle } from "react-icons/lu";
import ProjectCoverAvatar from "@/shared/components/display/ranking/ProjectCoverAvatar";
import {
  formatGradeDelta,
  formatResultGrade,
  gradeBarPercent,
  projectDisplayName,
} from "@/features/presentations/helpers/presentationResults";
import type { PresentationProjectResult } from "@/features/presentations/types/presentation.types";
import RankingPositionMark from "@/shared/components/display/ranking/RankingPositionMark";
import RankingProjectMeta from "./RankingProjectMeta";
import type { RankingGap } from "./rankingGap";
import styles from "./ProjectRanking.module.scss";

interface ProjectRankingRowProps {
  project: PresentationProjectResult & { position: number; grade: number };
  maxGrade: number;
  /** Pódio (1º–3º): linha em destaque, com a diferença para o vizinho. */
  featured: boolean;
  gap: RankingGap | null;
}

const ProjectRankingRow: React.FC<ProjectRankingRowProps> = ({ project, maxGrade, featured, gap }) => {
  const name = projectDisplayName(project);
  const trend = gap && gap.delta !== 0 ? (gap.delta > 0 ? "up" : "down") : undefined;

  return (
    <li className={clsx(styles.row, featured ? styles.featured : styles.compact)} data-position={project.position}>
      <span className={styles.position}>
        <RankingPositionMark position={project.position} />
      </span>
      <ProjectCoverAvatar image={project.image ?? null} className={styles.avatar} />

      <span className={styles.info}>
        <span className={styles.name} title={name}>
          {name}
        </span>
        <RankingProjectMeta
          evaluatorCount={project.evaluatorCount}
          externalEvaluatorCount={project.externalEvaluatorCount}
          passed={project.passed}
        />
      </span>

      <span className={styles.score}>
        <span
          className={styles.bar}
          role="meter"
          aria-valuemin={0}
          aria-valuemax={maxGrade}
          aria-valuenow={project.grade}
          aria-label={`Nota de ${name}`}
        >
          <span style={{ width: `${gradeBarPercent(project.grade, maxGrade)}%` }} />
        </span>
        {featured && gap && (
          <span className={styles.gapCaption}>
            {gap.delta === 0
              ? `Empate com o ${gap.neighborPosition}º`
              : `Diferença para o ${gap.neighborPosition}º: ${formatGradeDelta(gap.delta)}`}
          </span>
        )}
      </span>

      <span className={styles.grade}>
        <strong>{formatResultGrade(project.grade)}</strong>
        {featured && trend && (
          <span className={styles.delta} data-trend={trend}>
            <LuTriangle aria-hidden="true" />
            {formatGradeDelta(gap!.delta)}
          </span>
        )}
      </span>
    </li>
  );
};

export default ProjectRankingRow;
