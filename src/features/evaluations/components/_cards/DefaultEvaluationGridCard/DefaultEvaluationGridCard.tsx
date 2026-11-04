import React from "react";
import styles from "./DefaultEvaluationGridCard.module.scss";
import clsx from "clsx";
import { DefaultEvaluationGridCardProps } from "./types";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { NO_GRADE_LABEL, formatFinalGrade, hasFinalGrade } from "@/shared/utils/points/formatFinalGrade";
import { useEvaluationStatusLabel } from "@/features/evaluations/hooks/useEvaluationStatusLabel";
import { TbPencilStar } from "react-icons/tb";
import { FaEllipsisVertical } from "react-icons/fa6";
const statusColors: Record<string, string> = {
  pending: styles.badgePending,
  completed: styles.badgeCompleted,
  not_evaluated: styles.badgeNotEvaluated
};
const DefaultEvaluationGridCard: React.FC<DefaultEvaluationGridCardProps> = ({
  evaluation,
  className,
  onToggleMenu
}) => {
  const statusLabel = useEvaluationStatusLabel(evaluation.status);
  return <div className={clsx(styles.card, className)}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.iconContainer}>
          <TbPencilStar size={28} color="#ffffffff" />
        </div>

        <div className={styles.headerContent}>
          <div className={styles.titleBadgeWrapper}>
            <h3 className={styles.title} title={evaluation.title}>
              {evaluation.title}
            </h3>
            <TextBadge text={statusLabel} className={clsx(styles.statusBadge, statusColors[evaluation.status])} />
          </div>

          <button className={styles.optionsButton} aria-label="Opções" onClick={onToggleMenu} type="button">
            <FaEllipsisVertical size={20} color="#999" />
          </button>
        </div>
      </div>

      {/* Divider */}
      <hr className={styles.divider} />

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.infoRow}>
          <span className={styles.label}>Projeto:</span>
          <span className={styles.value}>{evaluation.projectName}</span>
        </div>

        <div className={styles.infoRow}>
          <span className={styles.label}>Evento:</span>
          <span className={styles.value}>{evaluation.eventName}</span>
        </div>

        <div className={clsx(styles.finalGradeContainer, evaluation.status !== "completed" && styles.pendingFinalGrade)}>
          {evaluation.status !== "completed" ? <span className={styles.labelFinalGrade}>
                {evaluation.status === "in_progress" ? "Em avaliação" : "Sem nota ainda"}
              </span> : <>
                <span className={styles.labelFinalGrade}>Nota final</span>
                <span className={styles.finalGrade}>
                  {hasFinalGrade(evaluation.finalGrade) ? formatFinalGrade(evaluation.finalGrade) : NO_GRADE_LABEL}
                </span>
              </>}
        </div>
      </div>

      {/* Footer - Data avaliação */}
      <div className={styles.footer}>
        {evaluation.status === "completed" ? "Avaliado" : "Iniciado"} {formatRelativeTimeFromNow(evaluation.updatedAt)}
      </div>
    </div>;
};
export default DefaultEvaluationGridCard;