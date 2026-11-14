import React from "react";
import clsx from "clsx";
import styles from "./EvaluationStatusPill.module.scss";
import { evaluationStatusColors } from "@/features/evaluations/constants/evaluationStatusColor.config";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import {
  STATUS_LABELS,
  overdueLabel,
} from "@/features/events/pages/live/CurrentEventLiveEvaluationsPage/components/SessionEvaluationsCard/components/EvaluationListItem/EvaluationListItem.helpers";

interface EvaluationStatusPillProps {
  status: EvaluationStatus;
  // Concluída depois de começar atrasada → "Concluída com atraso".
  startedLate?: boolean;
  // Fim da sessão — base do "Atrasada há X".
  dueAt?: string | null;
  className?: string;
}

// Pill de status de UMA avaliação (cor + rótulo), a mesma da lista de avaliadores do live e de "Disponíveis para avaliar".
const EvaluationStatusPill: React.FC<EvaluationStatusPillProps> = ({ status, startedLate, dueAt, className }) => {
  const color = evaluationStatusColors[status];
  return (
    <span className={clsx(styles.pill, className)} style={{ color: color?.text, background: color?.bg }}>
      {status === "completed" && startedLate
        ? "Concluída com atraso"
        : status === "overdue"
          ? overdueLabel(dueAt)
          : STATUS_LABELS[status]}
    </span>
  );
};

export default EvaluationStatusPill;
