import React from "react";
import { intervalToDuration, formatDuration } from "date-fns";
import { ptBR } from "date-fns/locale";
import styles from "./CurrentEventPostEventPage.module.scss";
import PostEventBanner from "./components/PostEventBanner";
import PostEventPersonalStatsSection from "./components/PostEventPersonalStatsSection";
import PostEventResultsSection from "./components/PostEventResultsSection";
import PostEventPublicationSection from "./components/PostEventPublicationSection";
import PostEventReportsSection from "./components/PostEventReportsSection";
import PostEventFooterActions from "./components/PostEventFooterActions";
import type { CurrentEventPostEventPageProps } from "./types";

function formatEventDuration(startAt?: string | null, endAt?: string | null): string | null {
  if (!startAt || !endAt) return null;
  const duration = intervalToDuration({ start: new Date(startAt), end: new Date(endAt) });
  const label = formatDuration(duration, { locale: ptBR, format: ["days", "hours", "minutes"] });
  return label || null;
}

// RDN Evento em Andamento §4.2/4.3 + progress/RDN-reports-postevento.md —
// substitui por completo a experiência ao vivo quando o evento vira
// "completed" (CurrentEventLiveLayout renderiza isto sem abas/Outlet).
// Banner de encerramento, stats pessoais, resultados do evento, publicação dos
// resultados (Fase 6, só quem gerencia o ciclo de vida) e acesso a relatórios.
// Os dados vêm da casca do live (EventLiveData) + resultado consolidado; o socket
// lifecycle (completed / results_published) recarrega o live.
const CurrentEventPostEventPage: React.FC<CurrentEventPostEventPageProps> = ({ event }) => {
  const durationLabel = formatEventDuration(event.effectiveStartAt, event.effectiveEndAt);

  // RDN Relatórios §5.1 — quem tem `canGenerateReports` gera qualquer tipo;
  // senão, com `allowEvaluatorSelfReports` ligado no evento, o avaliador ainda
  // gera (restrito) o relatório das próprias avaliações; senão a seção some.
  const canGenerateReports = event.permissions.canGenerateReports;
  const canSelfServeReports =
    !canGenerateReports &&
    event.permissions.canGrade &&
    Boolean(event.settings?.reports?.allowEvaluatorSelfReports);

  return (
    <div className={styles.page}>
      <PostEventBanner event={event} durationLabel={durationLabel} />
      <PostEventPersonalStatsSection event={event} durationLabel={durationLabel} />
      <PostEventResultsSection event={event} />
      <PostEventPublicationSection event={event} />

      {(canGenerateReports || canSelfServeReports) && (
        <PostEventReportsSection event={event} restricted={canSelfServeReports} />
      )}

      <PostEventFooterActions event={event} />
    </div>
  );
};

export default CurrentEventPostEventPage;
