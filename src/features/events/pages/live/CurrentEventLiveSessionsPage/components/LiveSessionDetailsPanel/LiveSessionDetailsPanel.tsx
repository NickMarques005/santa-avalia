import React, { useMemo } from "react";
import clsx from "clsx";
import { useSearchParams } from "react-router-dom";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import { splitSessionTitle } from "../../helpers/splitSessionTitle.helper";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import SessionHero from "./components/SessionHero";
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
  // Reservado pra quando a ilustração (mascote) for adicionada — sem imagem,
  // o cabeçalho renderiza normalmente, só sem o desenho no canto.
  illustrationSrc?: string;
}

const LiveSessionDetailsPanel: React.FC<LiveSessionDetailsPanelProps> = ({
  group,
  siblingGroups = [],
  onProjectClick,
  onClose,
  className,
  illustrationSrc,
}) => {
  const { user } = useUser();
  const { event } = useCurrentEventLive();
  const [, setSearchParams] = useSearchParams();

  const { main, sub } = useMemo(
    () => splitSessionTitle(group.occurrence.meta?.title),
    [group],
  );
  const { temporalState, occurrence, projects } = group;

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
  const progress =
    totalEvaluations > 0 ? (completedEvaluations / totalEvaluations) * 100 : 0;
  const isEmpty = projectRows.length === 0;

  const canGrade = !!event?.permissions.canGrade;
  const canManageResources = !!event?.permissions.canManageResources;

  const goToSibling = (sessionId: string) => {
    onClose?.();
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("sessionId", sessionId);
      return next;
    });
  };

  return (
    <div className={clsx(styles.panel, className)}>
      <SessionHero
        temporalState={temporalState}
        occurrence={occurrence}
        main={main}
        sub={sub}
        isEmpty={isEmpty}
        progress={progress}
        completedEvaluations={completedEvaluations}
        totalEvaluations={totalEvaluations}
        onClose={onClose}
        illustrationSrc={illustrationSrc}
      />

      {/* Corpo rolável*/}
      <div className={styles.content}>
        <ProjectsSection
          projectRows={projectRows}
          onProjectClick={onProjectClick}
          canGrade={canGrade}
          canManageResources={canManageResources}
          currentUserId={user?.id}
        />

        <SiblingsSection
          siblingGroups={siblingGroups}
          onSelect={goToSibling}
        />
      </div>
    </div>
  );
};

export default LiveSessionDetailsPanel;
