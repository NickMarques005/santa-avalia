import React from "react";
import clsx from "clsx";
import { LuUserCheck } from "react-icons/lu";
import styles from "./EvaluatorCoverageCard.module.scss";
import { EvaluatorCoverageCardProps } from "./types";
import CoverageWarning from "../CoverageWarning";

// Qualidade da cobertura → cor da barra (>= 80 ótimo, >= 60 razoável, resto crítico)
const getCoverageLevel = (percentage: number) => {
  if (percentage >= 80) return "good";
  if (percentage >= 60) return "medium";
  return "low";
};

const EvaluatorCoverageCard: React.FC<EvaluatorCoverageCardProps> = ({
  coverage,
  onViewProjects,
}) => {
  const { percentage, assignedProjects, unassignedProjects, totalProjects } = coverage;
  const barWidth = Math.min(Math.max(percentage, 0), 100);

  return (
    <div className={styles.card}>
      <div className={styles.body}>
        <div className={styles.header}>
          <LuUserCheck className={styles.icon} size={20} aria-hidden="true" />
          <h4 className={styles.title}>Cobertura de avaliadores</h4>
        </div>

        <span className={styles.percentage}>{percentage}%</span>
        <p className={styles.caption}>
          {assignedProjects} de {totalProjects}{" "}
          {totalProjects === 1 ? "projeto com avaliador" : "projetos com avaliador"}
        </p>

        <div
          className={styles.track}
          role="progressbar"
          aria-label="Cobertura de avaliadores"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={clsx(styles.fill, styles[`level-${getCoverageLevel(percentage)}`])}
            style={{ width: `${barWidth}%` }}
          />
        </div>
      </div>

      {unassignedProjects > 0 && (
        <CoverageWarning
          unassignedProjects={unassignedProjects}
          totalProjects={totalProjects}
          onViewProjects={onViewProjects}
        />
      )}
    </div>
  );
};

export default EvaluatorCoverageCard;
