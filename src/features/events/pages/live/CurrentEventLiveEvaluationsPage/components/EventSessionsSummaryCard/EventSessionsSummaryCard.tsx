import React, { useMemo } from "react";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { TbBroadcast, TbCalendarEvent, TbChevronRight, TbMapPin } from "react-icons/tb";
import styles from "./EventSessionsSummaryCard.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { CompleteCurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { occurrenceDistanceFromNow } from "@/features/events/helpers/live/occurrenceTemporalState";
import { formatLiveTimeRange } from "@/features/events/helpers/live/formatLiveClock";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

interface EventSessionsSummaryCardProps {
  eventId: string;
  groups: OccurrenceEvaluationGroup[];
  isLoading: boolean;
  maxItems?: number;
}

const TEMPORAL_BADGE: Record<string, { label: string; className: string }> = {
  active: { label: "Ao vivo", className: "temporal-active" },
  future: { label: "Em breve", className: "temporal-inactive" },
  ended: { label: "Encerrada", className: "temporal-inactive" },
};

const TEMPORAL_ICON: Record<string, React.ComponentType<{ size?: number }>> = {
  active: TbBroadcast,
  future: TbCalendarEvent,
  ended: TbCalendarEvent,
};

// Um dos poucos pontos que navega pra outra sub-rota do live com query
// própria (idem CurrentEventLiveProjectDetailPage) — a aba Sessões ainda não
// expõe esse foco via useEventNavigation, então cada consumidor monta a
// própria query string.
function buildSessionsPathWithFocus(eventId: string, sessionId: string): string {
  const path = CompleteCurrentEventLivePaths.SESSIONS.replace(":id", encodeURIComponent(eventId));
  return `${path}?sessionId=${encodeURIComponent(sessionId)}`;
}

const EventSessionsSummaryCard: React.FC<EventSessionsSummaryCardProps> = ({
  eventId,
  groups,
  isLoading,
  maxItems = 4,
}) => {
  const navigate = useNavigate();
  const { navigateToEventLiveSub } = useEventNavigation();

  const sortedGroups = useMemo(() => {
    const now = new Date();
    return [...groups]
      .sort((a, b) => occurrenceDistanceFromNow(a.occurrence, now) - occurrenceDistanceFromNow(b.occurrence, now))
      .slice(0, maxItems);
  }, [groups, maxItems]);

  return (
    <PageSectionCard
      title="Sessões do Evento"
      icon={TbCalendarEvent}
      iconSize={18}
      className={styles.card}
      headerRight={
        <button
          type="button"
          className={styles.viewAllButton}
          onClick={() => navigateToEventLiveSub(eventId, "SESSIONS")}
        >
          Ver todas
          <TbChevronRight size={14} />
        </button>
      }
    >
      {isLoading ? (
        <ul className={styles.list} aria-busy="true">
          {[0, 1, 2].map((index) => (
            <li key={index} className={styles.skeletonRow}>
              <span className={styles.skeletonIconCircle} />
              <span className={styles.skeletonLines}>
                <span className={styles.skeletonLine} style={{ width: "65%" }} />
                <span className={styles.skeletonLine} style={{ width: "45%" }} />
                <span className={styles.skeletonLine} style={{ width: "30%" }} />
              </span>
            </li>
          ))}
        </ul>
      ) : sortedGroups.length === 0 ? (
        <div className={styles.empty}>
          <p>Nenhuma sessão cadastrada</p>
        </div>
      ) : (
        <ul className={styles.list}>
          {sortedGroups.map((group) => {
            const totalEvaluations = group.projects.reduce(
              (acc, p) => acc + p.formAssignments.reduce((sum, fa) => sum + fa.evaluators.length, 0),
              0
            );
            const completedEvaluations = group.projects.reduce(
              (acc, p) =>
                acc +
                p.formAssignments.reduce(
                  (sum, fa) => sum + fa.evaluators.filter((row) => row.evaluation?.status === "completed").length,
                  0
                ),
              0
            );
            const badge = TEMPORAL_BADGE[group.temporalState];
            const TemporalIcon = TEMPORAL_ICON[group.temporalState];
            const isActive = group.temporalState === "active";

            return (
              <li key={group.occurrence.id}>
                <button
                  type="button"
                  className={styles.row}
                  onClick={() => navigate(buildSessionsPathWithFocus(eventId, group.occurrence.id))}
                >
                  <span
                    className={clsx(styles.timelineBar, isActive && styles.timelineBarActive)}
                    aria-hidden="true"
                  />

                  <span
                    className={clsx(styles.iconCircle, styles[`icon-${group.temporalState}`])}
                    aria-hidden="true"
                  >
                    <TemporalIcon size={18} />
                  </span>

                  <div className={styles.content}>
                    <div className={styles.titleRow}>
                      <span className={styles.title}>{group.occurrence.meta?.title ?? "Sessão"}</span>
                      <span className={clsx(styles.badge, styles[badge.className])}>{badge.label}</span>
                    </div>

                    <div className={styles.meta}>
                      {formatLiveTimeRange(group.occurrence.startsAt, group.occurrence.endsAt)}
                      {group.occurrence.meta?.location && (
                        <>
                          <span className={styles.metaDivider}>·</span>
                          <TbMapPin size={12} />
                          {group.occurrence.meta.location}
                        </>
                      )}
                    </div>

                    <span className={styles.countText}>
                      {completedEvaluations}/{totalEvaluations} avaliações
                    </span>
                  </div>

                  <TbChevronRight size={16} className={styles.chevron} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </PageSectionCard>
  );
};

export default EventSessionsSummaryCard;
