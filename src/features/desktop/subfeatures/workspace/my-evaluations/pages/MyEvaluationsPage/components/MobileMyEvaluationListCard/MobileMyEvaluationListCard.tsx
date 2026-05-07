import React from "react";
import styles from "./MobileMyEvaluationListCard.module.scss";
import clsx from "clsx";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { useEvaluationStatusLabel } from "@/shared/hooks/evaluation/useEvaluationStatusLabel";
import { MobileMyEvaluationListCardProps } from "./types";
import { LuClipboardList } from "react-icons/lu";
import {
  FaCalendar,
  FaEllipsisVertical,
  FaFolder,
  FaStar,
} from "react-icons/fa6";

const statusColors: Record<string, string> = {
  pending: styles.badgePending,
  completed: styles.badgeCompleted,
  not_evaluated: styles.badgeNotEvaluated,
};

const MobileMyEvaluationListCard: React.FC<MobileMyEvaluationListCardProps> = ({
  evaluation,
  className,
  onToggleMenu,
}) => {
  const statusLabel = useEvaluationStatusLabel(evaluation.status);
  return (
    <div className={clsx(styles.card, className)}>
      {/* Ícone e informações principais */}
      <div className={styles.topRow}>
        <div className={styles.iconContainer}>
          <LuClipboardList size={24} color="#fff" />
        </div>

        <div className={styles.titleStatusWrapper}>
          <h3 className={styles.title} title={evaluation.title}>
            {evaluation.title}
          </h3>
          <TextBadge
            text={statusLabel}
            className={clsx(
              styles.statusBadge,
              statusColors[evaluation.status],
            )}
          />
        </div>

        <button
          className={styles.optionsButton}
          aria-label="Opções"
          onClick={onToggleMenu}
          type="button"
        >
          <FaEllipsisVertical size={18} color="#999" />
        </button>
      </div>

      {/* Linha compacta com infos essenciais */}
      <div className={styles.infoRow}>
        {evaluation.status === "paused" ? (
          <span className={styles.finalGrade}>Em avaliação</span>
        ) : (
          <>
            <FaStar size={14} color="#eb2564" />
            <span className={styles.label}>Nota:</span>
            <span className={styles.finalGrade}>
              {evaluation.finalGrade.toFixed(1)}
            </span>
          </>
        )}
      </div>

      {/* Linha com projeto e evento (compacta) */}
      <div className={styles.metaRow}>
        {evaluation.projectName && (
          <span className={styles.metaItem}>
            <FaFolder size={12} color="#666" />
            {evaluation.projectName}
          </span>
        )}
        {evaluation.eventName && (
          <span className={styles.metaItem}>
            <FaCalendar size={12} color="#666" />
            {evaluation.eventName}
          </span>
        )}
      </div>

      {/* Data */}
      {evaluation.updatedAt && (
        <div className={styles.footer}>
          {evaluation.status === "paused" ? "Iniciado" : "Avaliado"}{" "}
          {formatRelativeTimeFromNow(evaluation.updatedAt)}
        </div>
      )}
    </div>
  );
};
export default MobileMyEvaluationListCard;
