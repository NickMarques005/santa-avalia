import React from "react";
import { TbArrowRight, TbClipboardCheck } from "react-icons/tb";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { computeLiveSessionOverview } from "@/features/events/subfeatures/live/helpers/computeLiveSessionOverview";
import {
  formatSessionDayLabel,
  formatSessionTime,
} from "@/features/events/subfeatures/live/helpers/formatSessionIdle";
import {
  getUpcomingSessions,
  resolveSessionIdleState,
} from "@/features/events/subfeatures/live/helpers/resolveSessionIdleState";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import LiveSessionHero from "../LiveSessionHero/LiveSessionHero";
import LiveSessionProjectChip from "../LiveSessionProjectChip/LiveSessionProjectChip";
import SessionIdleBanner from "../SessionIdleBanner/SessionIdleBanner";
import { summarizeLiveWork } from "@/features/events/subfeatures/live/helpers/summarizeLiveWork";
import { formatCount } from "@/shared/utils/string/pluralize";
import styles from "./LiveCurrentSessionCard.module.scss";

const MAX_UPCOMING_SESSIONS = 3;

interface LiveCurrentSessionCardProps {
  eventId: string;
  session: LiveSessionOverview | null;
  // vínculos de horário livre — ocupam o corpo quando a sessão atual não tem projetos próprios
  freeSession: LiveSessionOverview | null;
  // sessões do evento (sem o bucket "sem sessão"); alimentam o estado sem sessão ao vivo
  groups: OccurrenceEvaluationGroup[];
  isLoading: boolean;
}

const LiveCurrentSessionCard: React.FC<LiveCurrentSessionCardProps> = ({
  eventId,
  session,
  freeSession,
  groups,
  isLoading,
}) => {
  const { event } = useCurrentEventLive();
  const {
    navigateToEventLiveSub,
    navigateToEventEditSub,
    navigateToEventLiveProjectDetail,
  } = useEventNavigation();

  const renderIdleBody = () => {
    const now = new Date();
    const timezone = event?.period?.timezone;
    const sessions = groups.map((group) => group.occurrence);
    // Sem próxima sessão: recap das últimas realizadas (altura limitada, não cresce com o card ao lado).
    const isRecap = resolveSessionIdleState(sessions, now) === "finished_all";
    const upcoming = (
      isRecap
        ? sessions
            .filter(
              (s) => s.status !== "cancelled" && s.status !== "superseded",
            )
            .sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt))
        : getUpcomingSessions(sessions, now)
    ).slice(0, MAX_UPCOMING_SESSIONS);

    if (upcoming.length === 0) {
      return (
        <div className={styles.body}>
          <p className={styles.emptyText}>
            Nenhuma sessão foi cadastrada para este evento.
          </p>
        </div>
      );
    }

    const groupByOccurrence = new Map(
      groups.map((group) => [group.occurrence.id, group]),
    );

    return (
      <div className={styles.body}>
        <div className={styles.projectsBlock}>
          <p className={styles.blockLabel}>
            {isRecap ? "Sessões realizadas" : "Próximas sessões"}
          </p>
          <ul className={styles.upcomingList}>
            {upcoming.map((occurrence) => {
              const group = groupByOccurrence.get(occurrence.id);
              const projectCount = group?.projects.length ?? 0;
              const overview = group ? computeLiveSessionOverview(group) : null;
              return (
                <li key={occurrence.id} className={styles.upcomingItem}>
                  <span className={styles.upcomingTime}>
                    {formatSessionDayLabel(occurrence.startsAt, now, timezone)}{" "}
                    · {formatSessionTime(occurrence.startsAt, timezone)}
                  </span>
                  <span className={styles.upcomingTitle}>
                    {occurrence.meta?.title ?? "Sessão"}
                  </span>
                  <span className={styles.upcomingProjects}>
                    {/* Vincular avaliações a uma sessão é opcional: sem vínculo próprio, ela só aparece como concluída. */}
                    {isRecap
                      ? overview && overview.totalEvaluations > 0
                        ? `${overview.completedEvaluations}/${overview.totalEvaluations} avaliações`
                        : "Concluída"
                      : `${projectCount} ${projectCount === 1 ? "projeto" : "projetos"}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <footer className={styles.footer}>
          <button
            type="button"
            className={styles.footerLink}
            onClick={() => navigateToEventLiveSub(eventId, "SESSIONS")}
          >
            Ver todas as sessões
            <TbArrowRight size={16} aria-hidden="true" />
          </button>
        </footer>
      </div>
    );
  };

  const renderIdleHero = () => {
    const now = new Date();
    const sessions = groups.map((group) => group.occurrence);
    return (
      <SessionIdleBanner
        state={resolveSessionIdleState(sessions, now)}
        nextSession={getUpcomingSessions(sessions, now)[0] ?? null}
        stats={{
          totalSessions: sessions.length,
          // Conta o evento todo: avaliações de horário livre não pertencem a nenhuma sessão.
          completedEvaluations: event?.dashboard.completedCount ?? 0,
        }}
        canManageSessions={event?.permissions.canManageResources === true}
        timezone={event?.period?.timezone}
        onViewSession={() => navigateToEventLiveSub(eventId, "SESSIONS")}
        onViewResults={() => navigateToEventLiveSub(eventId, "EVALUATIONS")}
        onCreateSession={() => navigateToEventEditSub(eventId, "SESSIONS")}
      />
    );
  };

  const renderBody = () => {
    if (isLoading) {
      return (
        <div className={styles.skeletonBody} aria-busy="true">
          <div className={styles.skeletonLine} style={{ width: "40%" }} />
          <div className={styles.skeletonBlock} />
        </div>
      );
    }

    if (!session) return renderIdleBody();

    // Sessão sem projetos próprios: mostra os vínculos de horário livre (avaliáveis agora) e, sem eles, o evento
    // inteiro — nunca "0/0".
    if (session.projects.length === 0 && freeSession) {
      return renderProjectsBody(
        freeSession,
        "Avaliações de horário livre",
        "sem horário fixo",
      );
    }

    if (session.projects.length === 0 && event) {
      const { totalScheduledEvaluations, pendingProjectCount } = event.dashboard;
      const { isAllResolved, resolvedCount } = summarizeLiveWork(event.dashboard);

      return (
        <div className={styles.body}>
          <div className={styles.projectsBlock}>
            <p className={styles.blockLabel}>Progresso do evento</p>
            <p className={styles.eventSummary}>
              {pendingProjectCount > 0
                ? `Há ${formatCount(pendingProjectCount, "projeto", "projetos")} ainda sem avaliações ou com avaliação pendente.`
                : isAllResolved
                  ? "Todas as avaliações do evento foram encerradas."
                  : "Esta sessão não tem avaliações próprias."}
            </p>
          </div>

          <footer className={styles.footer}>
            <span className={styles.footerSummary}>
              <span className={styles.footerIcon} aria-hidden="true">
                <TbClipboardCheck size={18} />
              </span>
              {resolvedCount}/{totalScheduledEvaluations} avaliações no evento
            </span>
            <button
              type="button"
              className={styles.footerLink}
              onClick={() => navigateToEventLiveSub(eventId, "PROJECTS")}
            >
              Ver todos os projetos
              <TbArrowRight size={16} aria-hidden="true" />
            </button>
          </footer>
        </div>
      );
    }

    return renderProjectsBody(
      session,
      "Projetos atribuídos a esta sessão",
      "nesta sessão",
    );
  };

  const renderProjectsBody = (
    overview: LiveSessionOverview,
    label: string,
    scopeLabel: string,
  ) => {
    const {
      projects,
      totalProjects,
      completedProjects,
      totalEvaluations,
      completedEvaluations,
    } = overview;

    return (
      <div className={styles.body}>
        <div className={styles.projectsBlock}>
          <p className={styles.blockLabel}>{label}</p>
          {projects.length > 0 ? (
            <HorizontalScrollSlider scrollAmount="page">
              <ul className={styles.projectTrack}>
                {projects.map((project) => (
                  <LiveSessionProjectChip
                    key={project.projectId}
                    project={project}
                    onClick={() =>
                      navigateToEventLiveProjectDetail(
                        eventId,
                        project.projectId,
                      )
                    }
                  />
                ))}
              </ul>
            </HorizontalScrollSlider>
          ) : (
            <p className={styles.emptyText}>
              Nenhum vínculo de avaliação foi designado a esta sessão.
            </p>
          )}
        </div>

        <footer className={styles.footer}>
          <span className={styles.footerSummary}>
            <span className={styles.footerIcon} aria-hidden="true">
              <TbClipboardCheck size={18} />
            </span>
            {completedProjects} de {totalProjects}{" "}
            {totalProjects === 1 ? "projeto avaliado" : "projetos avaliados"}{" "}
            {scopeLabel}
          </span>
          <span className={styles.footerEvaluations}>
            {completedEvaluations}/{totalEvaluations} avaliações
          </span>
          <button
            type="button"
            className={styles.footerLink}
            onClick={() => navigateToEventLiveSub(eventId, "PROJECTS")}
          >
            Ver todos os projetos
            <TbArrowRight size={16} aria-hidden="true" />
          </button>
        </footer>
      </div>
    );
  };

  return (
    <section className={styles.card}>
      {isLoading ? (
        <div className={styles.heroSkeleton} aria-hidden="true" />
      ) : session ? (
        <LiveSessionHero occurrence={session.occurrence} />
      ) : (
        renderIdleHero()
      )}
      {renderBody()}
    </section>
  );
};

export default LiveCurrentSessionCard;
