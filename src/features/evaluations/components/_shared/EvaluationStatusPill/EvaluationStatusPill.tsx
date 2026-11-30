import React from "react";
import clsx from "clsx";
import styles from "./EvaluationStatusPill.module.scss";
import { evaluationStatusColors } from "@/features/evaluations/constants/evaluationStatusColor.config";
import type { EvaluationStatus } from "@/shared/types/evaluation/evaluation.types";
import {
  STATUS_LABELS,
  overdueLabel,
} from "@/features/events/subfeatures/live/pages/CurrentEventLiveEvaluationsPage/components/SessionEvaluationsCard/components/EvaluationListItem/EvaluationListItem.helpers";

interface EvaluationStatusPillProps {
  status: EvaluationStatus;
  // Concluída depois de começar atrasada → "Concluída com atraso".
  startedLate?: boolean;
  // Fim da sessão — base do "Atrasada há X".
  dueAt?: string | null;
  className?: string;
  // Rótulo próprio da tela (ex.: "Aguardando a vez" na apresentação) mantendo a cor do status.
  label?: string;
  // Descartada da consolidação: vence o status (é sempre uma concluída).
  discarded?: boolean;
}

const DISCARDED_COLOR = { text: "#b42318", bg: "#fef3f2" };

// Pill de status de UMA avaliação (cor + rótulo), a mesma da lista de avaliadores do live e de "Disponíveis para avaliar".
const EvaluationStatusPill: React.FC<EvaluationStatusPillProps> = ({ status, startedLate, dueAt, className, label, discarded }) => {
  if (discarded) {
    return (
      <span className={clsx(styles.pill, className)} style={{ color: DISCARDED_COLOR.text, background: DISCARDED_COLOR.bg }}>
        Descartada
      </span>
    );
  }
  const color = evaluationStatusColors[status];
  return (
    <span className={clsx(styles.pill, className)} style={{ color: color?.text, background: color?.bg }}>
      {label ??
        (status === "completed" && startedLate
        ? "Concluída com atraso"
        : status === "overdue"
          ? overdueLabel(dueAt)
          : STATUS_LABELS[status])}
    </span>
  );
};

export default EvaluationStatusPill;
