import React from "react";
import styles from "./DefaultEvaluationGridCard.module.scss";
import clsx from "clsx";
import { DefaultEvaluationGridCardProps } from "./types";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import TextBadge from "@/shared/components/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { useEvaluationStatusLabel } from "@/shared/hooks/evaluation/useEvaluationStatusLabel";

const statusColors: Record<string, string> = {
  pending: styles.badgePending,
  completed: styles.badgeCompleted,
  not_evaluated: styles.badgeNotEvaluated,
};

const DefaultEvaluationGridCard: React.FC<DefaultEvaluationGridCardProps> = ({
  evaluation,
  className,
  onToggleMenu,
}) => {

  const statusLabel = useEvaluationStatusLabel(evaluation.status);

  return (
    <div className={clsx(styles.card, className)}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.iconContainer}>
          <BaseIcon name="TbPencilStar" size={28} color="#ffffffff" />
        </div>

        <div className={styles.headerContent}>
          <div className={styles.titleBadgeWrapper}>
            <h3 className={styles.title} title={evaluation.title}>
              {evaluation.title}
            </h3>
            <TextBadge
              text={statusLabel}
              className={clsx(styles.statusBadge, statusColors[evaluation.status])}
            />
          </div>

          <button
            className={styles.optionsButton}
            aria-label="Opções"
            onClick={onToggleMenu}
            type="button"
          >
            <BaseIcon name="FaEllipsisVertical" hasHover size={20} color="#999" />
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

        <div className={clsx(
          styles.finalGradeContainer,
          evaluation.status === "paused" && styles.pendingFinalGrade)}>
          {
            evaluation.status === "paused" ?
              <span className={styles.labelFinalGrade}>
                {"Em avaliação"}
              </span>
              :
              <>
                <span className={styles.labelFinalGrade}>Nota final</span>
                <span className={styles.finalGrade}>
                  {evaluation.finalGrade.toFixed(1)}
                </span>
              </>
          }
        </div>
      </div>

      {/* Footer - Data avaliação */}
      <div className={styles.footer}>
        {evaluation.status === "paused" ? "Iniciado" : "Avaliado"} {formatRelativeTimeFromNow(evaluation.updatedAt)}
      </div>
    </div>
  );
};

export default DefaultEvaluationGridCard;