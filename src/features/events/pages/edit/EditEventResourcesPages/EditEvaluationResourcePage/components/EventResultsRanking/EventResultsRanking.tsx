import React, { useState } from "react";
import clsx from "clsx";
import { LuChevronDown, LuChevronUp, LuTrophy } from "react-icons/lu";
import styles from "./EventResultsRanking.module.scss";
import { useGetEventResults, useGetProjectResult } from "@/features/evaluations/services";
import { formatScore } from "@/shared/lib/scoring/gradeMode";
import type { EventResultItem } from "@/features/evaluations/types/evaluation.consolidation.types";

const COLLAPSED_LIMIT = 5;

interface EventResultsRankingProps {
  eventId: string;
  className?: string;
}

const statusLabel = (status: "provisional" | "final") => (status === "final" ? "Resultado final" : "Resultado provisório");

const formatDateTime = (iso: string) => new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });

// Dica do selo "revisado": a nota mudou depois do encerramento (avaliação descartada/restaurada).
const revisedTitle = (item: EventResultItem) =>
  `Nota revisada depois do encerramento (no encerramento: ${
    item.closingDisplayScore === null ? "sem nota" : `${formatScore(item.closingDisplayScore)} / ${formatScore(item.displayMaxScore)}`
  })`;

const ProjectBreakdown: React.FC<{ eventId: string; projectId: string }> = ({ eventId, projectId }) => {
  const { data, isLoading } = useGetProjectResult(eventId, projectId);
  if (isLoading) return <p className={styles.breakdownHint}>Carregando…</p>;
  if (!data || data.perFormScores.length === 0) return <p className={styles.breakdownHint}>Nenhum formulário com nota ainda.</p>;

  return (
    <>
      <ul className={styles.breakdown}>
        {data.perFormScores.map((score) => (
          <li key={score.formAssignmentId} className={styles.breakdownRow}>
            <span className={styles.breakdownTitle}>{score.formTitle ?? "Formulário"}</span>
            <span className={styles.breakdownMeta}>
              {formatScore(score.score)} / {formatScore(score.maxScore)} · peso {formatScore(score.relativeWeight)}% · {score.evaluationsCount}{" "}
              {score.evaluationsCount === 1 ? "avaliação" : "avaliações"}
              {score.discardedCount > 0 ? ` (${score.discardedCount} descartada${score.discardedCount === 1 ? "" : "s"})` : ""}
              {score.round > 1 ? ` · rodada ${score.round}` : ""}
            </span>
          </li>
        ))}
      </ul>
      {data.revised && (
        <p className={styles.breakdownHint}>
          Nota revisada depois do encerramento
          {data.revisedAt ? ` (última revisão em ${formatDateTime(data.revisedAt)})` : ""} — no encerramento:{" "}
          {data.closingDisplayScore === null ? "sem nota" : `${formatScore(data.closingDisplayScore)} / ${formatScore(data.displayMaxScore)}`}.
        </p>
      )}
    </>
  );
};

const Row: React.FC<{ eventId: string; item: EventResultItem; expanded: boolean; onToggle: () => void }> = ({ eventId, item, expanded, onToggle }) => (
  <li className={styles.item}>
    <button type="button" className={styles.rowButton} onClick={onToggle} aria-expanded={expanded}>
      <span className={clsx(styles.rank, item.rank === 1 && styles.rankFirst)}>{item.rank ?? "—"}º</span>
      <span className={styles.projectName}>
        {item.projectName}
        {item.tied && <span className={styles.tied}>empate</span>}
        {item.revised && (
          <span className={styles.revised} title={revisedTitle(item)}>
            revisado
          </span>
        )}
      </span>
      <span className={styles.score}>
        {item.displayScore === null ? "Sem nota" : `${formatScore(item.displayScore)} / ${formatScore(item.displayMaxScore)}`}
      </span>
      {expanded ? <LuChevronUp size={16} /> : <LuChevronDown size={16} />}
    </button>
    {expanded && <ProjectBreakdown eventId={eventId} projectId={item.projectId} />}
  </li>
);

/**
 * Ranking do evento (nota consolidada por projeto). Empate = mesma posição; projeto sem nota fica de fora do ranking
 * (formulário sem nota ou ainda sem avaliação). Clicar num projeto mostra a nota por formulário e o peso de cada um.
 */
const EventResultsRanking: React.FC<EventResultsRankingProps> = ({ eventId, className }) => {
  const { data, isLoading } = useGetEventResults(eventId);
  const [showAll, setShowAll] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (isLoading || !data) return null;
  const ranked = data.items.filter((item) => item.rank !== null);
  if (data.summary.totalProjects === 0) return null;

  const visible = showAll ? ranked : ranked.slice(0, COLLAPSED_LIMIT);

  return (
    <section className={clsx(styles.section, className)}>
      <header className={styles.header}>
        <LuTrophy size={18} />
        <h3 className={styles.title}>Ranking do evento</h3>
        <span
          className={clsx(styles.badge, data.status === "final" && styles.badgeFinal)}
          title={data.frozenAt ? `Resultado congelado em ${formatDateTime(data.frozenAt)}` : undefined}
        >
          {statusLabel(data.status)}
        </span>
        {data.resultsPublishedAt && (
          <span
            className={clsx(styles.badge, styles.badgePublished)}
            title={`Publicado ao público em ${formatDateTime(data.resultsPublishedAt)}`}
          >
            Publicado
          </span>
        )}
      </header>

      {ranked.length === 0 ? (
        <p className={styles.empty}>
          Ainda não há projetos com nota. A nota aparece quando há avaliações enviadas em formulários que geram nota.
        </p>
      ) : (
        <>
          <ol className={styles.list}>
            {visible.map((item) => (
              <Row
                key={item.projectId}
                eventId={eventId}
                item={item}
                expanded={expandedId === item.projectId}
                onToggle={() => setExpandedId((current) => (current === item.projectId ? null : item.projectId))}
              />
            ))}
          </ol>
          {ranked.length > COLLAPSED_LIMIT && (
            <button type="button" className={styles.more} onClick={() => setShowAll((value) => !value)}>
              {showAll ? "Mostrar menos" : `Ver todos os ${ranked.length} projetos`}
            </button>
          )}
        </>
      )}

      {data.summary.unrankedCount > 0 && ranked.length > 0 && (
        <p className={styles.footnote}>
          {data.summary.unrankedCount} {data.summary.unrankedCount === 1 ? "projeto sem nota" : "projetos sem nota"} (fora do ranking).
        </p>
      )}
      {data.summary.revisedCount > 0 && (
        <p className={styles.footnote}>
          {data.summary.revisedCount} {data.summary.revisedCount === 1 ? "projeto teve a nota revisada" : "projetos tiveram a nota revisada"} depois do
          encerramento (avaliação descartada ou restaurada).
        </p>
      )}
    </section>
  );
};

export default EventResultsRanking;
