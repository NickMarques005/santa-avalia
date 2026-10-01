import React from "react";
import type { EventPendingEvaluationsSummary } from "@/features/events/types/event.lifecycle.types";
import styles from "./LivePendingEvaluationsSummary.module.scss";

interface LivePendingEvaluationsSummaryProps {
  summary: Pick<EventPendingEvaluationsSummary, "total" | "byStatus" | "evaluators">;
  // O que acontece com elas na ação em questão (encerrar/cancelar) — frase completa, com ponto final.
  consequence: string;
  className?: string;
}

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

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
    notStarted > 0 ? plural(notStarted, "não iniciada", "não iniciadas") : null,
    summary.byStatus.in_progress > 0 ? `${summary.byStatus.in_progress} em andamento` : null,
    summary.byStatus.paused > 0 ? plural(summary.byStatus.paused, "pausada", "pausadas") : null,
  ].filter((part): part is string => part !== null);

  return (
    <div className={className ? `${styles.container} ${className}` : styles.container}>
      <p className={styles.headline}>
        <strong>{plural(summary.total, "avaliação em aberto", "avaliações em aberto")}</strong> de{" "}
        {plural(summary.evaluators, "avaliador", "avaliadores")}
      </p>
      {parts.length > 0 && <p className={styles.breakdown}>{parts.join(" · ")}</p>}
      <p className={styles.consequence}>{consequence}</p>
    </div>
  );
};

export default LivePendingEvaluationsSummary;
