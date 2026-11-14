import React, { useMemo, useState } from "react";
import clsx from "clsx";
import { LuChevronLeft, LuChevronRight, LuInfo } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import CircularProgressChart from "@/shared/components/display/chart/CircularProgressChart";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";
import type { PostEventEvaluatorProgress } from "@/features/events/types/event.postEvent.types";
import { buildProgressHint, buildProgressLegend, GLASS_AVATAR_PROPS, percentOf } from "../../helpers/postEventDisplay.helper";
import PostEventPill from "../PostEventPill";
import styles from "./PostEventProgressCard.module.scss";

interface PostEventProgressCardProps {
  dashboard: EventLiveDashboardStats;
  // Dica de próximos passos — só para quem acompanha todos os avaliadores.
  showHint: boolean;
  // Progresso por avaliador (menor % primeiro); `null` para quem não vê todos os avaliadores.
  evaluators: PostEventEvaluatorProgress[] | null;
}

const PAGE_SIZE = 5;

const EvaluatorProgressList: React.FC<{ evaluators: PostEventEvaluatorProgress[] }> = ({ evaluators }) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("pt-BR");
    return term ? evaluators.filter((item) => item.name.toLocaleLowerCase("pt-BR").includes(term)) : evaluators;
  }, [evaluators, search]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const first = filtered.length === 0 ? 0 : (current - 1) * PAGE_SIZE + 1;
  const last = (current - 1) * PAGE_SIZE + visible.length;

  return (
    <section className={styles.evaluators} aria-label="Progresso por avaliador">
      <header className={styles.evaluatorsHead}>
        <h4>Progresso por avaliador</h4>
        <span className={styles.evaluatorsCount}>
          {evaluators.length} {evaluators.length === 1 ? "avaliador" : "avaliadores"}
        </span>
      </header>

      {evaluators.length > PAGE_SIZE && (
        <SearchDynamicInputField
          className={styles.search}
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Buscar avaliador..."
          aria-label="Buscar avaliador"
          variant="filled"
          inputSize="md"
        />
      )}

      {visible.length === 0 ? (
        <p className={styles.empty}>Nenhum avaliador encontrado.</p>
      ) : (
        <ul className={styles.evaluatorList}>
          {visible.map((item) => {
            const pct = percentOf(item.completed, item.total);
            return (
              <li key={item.key} className={styles.evaluatorRow}>
                <ProfileAvatar avatarImage={item.avatarUrl ?? undefined} size={34} {...GLASS_AVATAR_PROPS} />
                <span className={styles.evaluatorWho}>
                  <span className={styles.evaluatorName} title={item.name}>
                    {item.name}
                  </span>
                  <span className={styles.evaluatorKind}>
                    <PostEventPill
                      label={item.external ? "Externo" : "Membro"}
                      tone={item.external ? "info" : "neutral"}
                    />
                  </span>
                </span>
                <span
                  className={styles.evaluatorTrack}
                  role="progressbar"
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${item.name}: ${item.completed} de ${item.total} concluídas`}
                >
                  <span className={styles.evaluatorFill} style={{ width: `${pct}%` }} />
                </span>
                <span className={clsx(styles.evaluatorValue, pct < 100 && styles.evaluatorValueOpen)}>
                  {item.completed}
                  <small> / {item.total}</small>
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {pageCount > 1 && (
        <footer className={styles.pagerRow}>
          <span>
            {first}–{last} de {filtered.length}
          </span>
          <div className={styles.pager}>
            <button type="button" aria-label="Página anterior" disabled={current <= 1} onClick={() => setPage(current - 1)}>
              <LuChevronLeft size={14} />
            </button>
            <span>
              {current} / {pageCount}
            </span>
            <button
              type="button"
              aria-label="Próxima página"
              disabled={current >= pageCount}
              onClick={() => setPage(current + 1)}
            >
              <LuChevronRight size={14} />
            </button>
          </div>
        </footer>
      )}
    </section>
  );
};

const PostEventProgressCard: React.FC<PostEventProgressCardProps> = ({ dashboard, showHint, evaluators }) => {
  const total = dashboard.totalScheduledEvaluations;
  const pct = percentOf(dashboard.completedCount, total);
  const legend = buildProgressLegend(dashboard);
  const hint = showHint ? buildProgressHint(dashboard) : null;

  return (
    <ContentSection
      title="Progresso das avaliações"
      compact
      className={styles.card}
      headerSmallContent={
        <span className={styles.meta}>
          {total} {total === 1 ? "avaliação prevista" : "avaliações previstas"}
        </span>
      }
    >
      <div className={styles.summary}>
        <div
          className={styles.ring}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Avaliações concluídas"
        >
          <CircularProgressChart value={pct} size={132} thickness={13} color="#e11d48" trackColor="#ffe4e8">
            <span className={styles.ringCenter}>
              <strong>
                {pct}
                <small>%</small>
              </strong>
              <span>
                {dashboard.completedCount} de {total} concluídas
              </span>
            </span>
          </CircularProgressChart>
        </div>

        <ul className={styles.legend}>
          {legend.map((item) => (
            <li key={item.key}>
              <span className={clsx(styles.swatch, styles[item.tone])} aria-hidden="true" />
              <span className={styles.legendLabel}>{item.label}</span>
              <span className={styles.legendValue}>{item.value}</span>
              <span className={styles.legendPct}>{percentOf(item.value, total)}%</span>
            </li>
          ))}
        </ul>
      </div>

      {hint && (
        <p className={styles.hint}>
          <LuInfo size={15} aria-hidden="true" />
          {hint}
        </p>
      )}

      {evaluators && evaluators.length > 0 && <EvaluatorProgressList evaluators={evaluators} />}
    </ContentSection>
  );
};

export default PostEventProgressCard;
