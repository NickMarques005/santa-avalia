import React from "react";
import type { EventPendingEvaluationsSummary } from "@/features/events/types/event.lifecycle.types";
import styles from "./LivePendingEvaluationsSummary.module.scss";
import { formatCount } from "@/shared/utils/string/pluralize";

interface LivePendingEvaluationsSummaryProps {
  summary: Pick<EventPendingEvaluationsSummary, "total" | "byStatus" | "evaluators">;
  // O que acontece com elas na ação em questão (encerrar/cancelar) — frase completa, com ponto final.
  consequence: string;
  className?: string;
}

// Resumo das avaliações ainda abertas, usado nos diálogos de encerrar/cancelar/estender do live. Agrupa
// agendadas+disponíveis em "não iniciadas" (para o organizador é a mesma coisa: ninguém começou).
const LivePendingEvaluationsSummary: React.FC<LivePendingEvaluationsSummaryProps> = ({
  summary,
  consequence,
  className,
}) => {
  if (summary.total === 0) {
    return <p className={className ? `${styles.empty} ${className}` : styles.empty}>Nenhuma avaliação em aberto.</p>;
  }

  const notStarted = summary.byStatus.scheduled + summary.byStatus.available;
  const parts = [
    notStarted > 0 ? formatCount(notStarted, "não iniciada", "não iniciadas") : null,
    summary.byStatus.in_progress > 0 ? `${summary.byStatus.in_progress} em andamento` : null,
  ].filter((part): part is string => part !== null);

  return (
    <div className={className ? `${styles.container} ${className}` : styles.container}>
      <p className={styles.headline}>
        <strong>{formatCount(summary.total, "avaliação em aberto", "avaliações em aberto")}</strong> de{" "}
        {formatCount(summary.evaluators, "avaliador", "avaliadores")}
      </p>
      {parts.length > 0 && <p className={styles.breakdown}>{parts.join(" · ")}</p>}
      <p className={styles.consequence}>{consequence}</p>
    </div>
  );
};

export default LivePendingEvaluationsSummary;
