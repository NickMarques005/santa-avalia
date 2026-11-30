import React, { useId, useMemo } from "react";
import clsx from "clsx";
import { useSearchParams } from "react-router-dom";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { splitSessionTitle } from "../../helpers/splitSessionTitle.helper";
import { useLiveSessionsNow } from "../../hooks/useLiveSessionsNow";
import { computeOccurrenceTemporalState } from "@/features/events/subfeatures/live/helpers/occurrenceTemporalState";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { DEFAULT_EVENT_TIMEZONE } from "@/features/events/helpers/formatEventSchedule.helper";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import SessionDrawerHeader from "./components/SessionDrawerHeader";
import ProjectsSection from "./components/ProjectsSection";
import SiblingsSection from "./components/SiblingsSection";
import styles from "./LiveSessionDetailsPanel.module.scss";

interface LiveSessionDetailsPanelProps {
  group: OccurrenceEvaluationGroup;
  // Outras sessões do mesmo dia (excluindo a atual) — "Sessões da mesma etapa".
  siblingGroups?: OccurrenceEvaluationGroup[];
  onProjectClick?: (projectId: string) => void;
  onClose?: () => void;
  className?: string;
}

const LiveSessionDetailsPanel: React.FC<LiveSessionDetailsPanelProps> = ({
  group,
  siblingGroups = [],
  onProjectClick,
  onClose,
  className,
}) => {
  const { user } = useUser();
  const { event } = useCurrentEventLive();
  const [, setSearchParams] = useSearchParams();
  const now = useLiveSessionsNow();
  const titleId = useId();

  const { main, sub } = useMemo(
    () => splitSessionTitle(group.occurrence.meta?.title),
    [group],
  );
  const { occurrence, projects } = group;
  // Derivado de "agora" (timer compartilhado de 30s), nunca persistido.
  const status = computeOccurrenceTemporalState(occurrence, now);

  const projectRows = useMemo(
    () =>
      projects.map((project) => {
        const rows = project.formAssignments.flatMap((fa) => fa.evaluators);
        const totalEvaluations = rows.length;
        const completedEvaluations = rows.filter(
          (row) => row.evaluation?.status === "completed",
        ).length;
        return { project, totalEvaluations, completedEvaluations };
      }),
    [projects],
  );

  const totalEvaluations = projectRows.reduce(
    (sum, p) => sum + p.totalEvaluations,
    0,
  );
  const completedEvaluations = projectRows.reduce(
    (sum, p) => sum + p.completedEvaluations,
    0,
  );

  // Atrasadas (sessão terminou, ainda respondíveis) x encerradas sem resposta (não avaliada / ausente).
  const evaluationStatuses = projects.flatMap((p) =>
    p.formAssignments.flatMap((fa) =>
      fa.evaluators.map((row) => row.evaluation?.status),
    ),
  );
  const overdueCount = evaluationStatuses.filter((s) => s === "overdue").length;
  const notEvaluatedCount = evaluationStatuses.filter(
    (s) => s === "not_evaluated" || s === "no_show",
  ).length;

  const canGrade = !!event?.permissions.canGrade;
  const manageSessionsPath = event?.permissions.canManageSessions
    ? CompleteCurrentEventEditPaths.SESSIONS.replace(":id", event.id)
    : undefined;

  const goToSibling = (sessionId: string) => {
    onClose?.();
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("sessionId", sessionId);
      return next;
    });
  };

  return (
    <section
      className={clsx(styles.panel, className)}
      aria-labelledby={titleId}
    >
      <SessionDrawerHeader
        status={status}
        eyebrow={sub ? main : undefined}
        title={sub ?? main}
        titleId={titleId}
        startsAt={occurrence.startsAt}
        endsAt={occurrence.endsAt}
        now={now}
        timezone={event?.lifecycle?.timezone ?? DEFAULT_EVENT_TIMEZONE}
        location={occurrence.meta?.location ?? undefined}
        projectsCount={projectRows.length}
        evaluationsDone={completedEvaluations}
        evaluationsTotal={totalEvaluations}
        overdueCount={overdueCount}
        notEvaluatedCount={notEvaluatedCount}
        onClose={onClose}
      />

      {/* Corpo rolável*/}
      <div className={styles.content}>
        <ProjectsSection
          projectRows={projectRows}
          onProjectClick={onProjectClick}
          canGrade={canGrade}
          currentUserId={user?.id}
          manageSessionsPath={manageSessionsPath}
        />

        <SiblingsSection siblingGroups={siblingGroups} onSelect={goToSibling} />
      </div>
    </section>
  );
};

export default LiveSessionDetailsPanel;
