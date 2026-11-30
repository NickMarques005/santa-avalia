import React from "react";
import type { EventPendingEvaluationsSummary } from "@/features/events/types/event.lifecycle.types";
import { useGetEventClosePreview } from "@/features/events/subfeatures/live/services";
import { buildClosePreviewNotes } from "@/features/events/helpers/closePreviewNotes.helper";
import LivePendingEvaluationsSummary from "../LivePendingEvaluationsSummary";
import styles from "./LiveCloseEventPreview.module.scss";

interface LiveCloseEventPreviewProps {
  eventId: string;
  // Resumo que a casca do live já tem — mostrado enquanto o `close-preview` carrega (ou se ele falhar).
  fallbackPending?: EventPendingEvaluationsSummary | null;
}

// Conteúdo do diálogo "Encerrar o evento agora?": avaliações abertas + o que mais o encerramento faz (projetos sem
// nota, formulários encerrados, relatórios automáticos). O `close-preview` só informa — se falhar, o diálogo segue
// funcionando com o resumo da casca.
const LiveCloseEventPreview: React.FC<LiveCloseEventPreviewProps> = ({ eventId, fallbackPending }) => {
  const { data, isLoading } = useGetEventClosePreview({ eventId });
  const preview = data?.data ?? null;
  const pending = preview?.pendingEvaluations ?? fallbackPending ?? null;

  return (
    <div className={styles.container}>
      {pending && pending.total > 0 && (
        <LivePendingEvaluationsSummary summary={pending} consequence="Encerrar agora as marca como não avaliadas." />
      )}
      {preview && (
        <ul className={styles.notes}>
          {buildClosePreviewNotes(preview).map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
      {isLoading && !preview && <p className={styles.loading}>Calculando o impacto do encerramento…</p>}
    </div>
  );
};

export default LiveCloseEventPreview;
