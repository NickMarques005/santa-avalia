import React, { useMemo } from "react";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { TbCalendarEvent, TbChevronRight, TbMapPin } from "react-icons/tb";
import { LuArrowRight } from "react-icons/lu";
import { FaFire } from "react-icons/fa6";
import styles from "./EventSessionsSummaryCard.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteCurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { occurrenceDistanceFromNow } from "@/features/events/subfeatures/live/helpers/occurrenceTemporalState";
import { formatLiveTimeRange } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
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
  active: FaFire,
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
                  className={clsx(styles.row, isActive && styles.rowActive)}
                  onClick={() => navigate(buildSessionsPathWithFocus(eventId, group.occurrence.id))}
                >
                  <span className={clsx(styles.iconWrap, styles[`icon-${group.temporalState}`])} aria-hidden="true">
                    <TemporalIcon size={24} />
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
                          <TbMapPin size={14} />
                          {group.occurrence.meta.location}
                        </>
                      )}
                    </div>

                    {/* Sessão órfã (sem projeto) ou só com vínculo aberto sem avaliador: "0/0" não diz nada. */}
                    <span className={styles.countText}>
                      {totalEvaluations > 0
                        ? `${completedEvaluations}/${totalEvaluations} avaliações`
                        : group.projects.length > 0
                          ? `${group.projects.length} ${group.projects.length === 1 ? "projeto" : "projetos"}`
                          : "Nenhum projeto nesta sessão"}
                    </span>
                  </div>

                  <TbChevronRight size={18} className={styles.chevron} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {!isLoading && sortedGroups.length > 0 && (
        <ButtonLink
          to={CompleteCurrentEventLivePaths.SESSIONS.replace(":id", encodeURIComponent(eventId))}
          variant="outline"
          scheme="primary"
          rightIcon={LuArrowRight}
          className={styles.viewAllLink}
        >
          Ver todas as sessões
        </ButtonLink>
      )}
    </PageSectionCard>
  );
};

export default EventSessionsSummaryCard;
