import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi2";
import styles from "./CurrentEventLiveProjectDetailPage.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import {
  useLiveEventProjectDetail,
  useLiveEventProjectSessions,
} from "@/features/events/hooks/live";
import {
  buildCurrentEventLivePath,
  CompleteCurrentEventLivePaths,
} from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { buildProjectDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import LiveProjectDetailHeader from "./components/LiveProjectDetailHeader";
import LiveProjectDisciplinesSection from "./components/LiveProjectDisciplinesSection";
import LiveProjectSessionsSection from "./components/LiveProjectSessionsSection";
import LiveProjectEvaluationsSection from "./components/LiveProjectEvaluationsSection";

// A aba Avaliações não recebe filtro via useEventNavigation (só troca :id) —
// mesma técnica pontual usada pelo card de resumo de sessões da aba
// Avaliações (query param direto pelo router, sem estender o helper genérico).
function buildEvaluationsPathWithProjectFilter(
  eventId: string,
  projectId: string,
): string {
  const path = CompleteCurrentEventLivePaths.EVALUATIONS.replace(
    ":id",
    encodeURIComponent(eventId),
  );
  return `${path}?projectId=${encodeURIComponent(projectId)}`;
}

function buildSessionsPathWithFocus(
  eventId: string,
  sessionId: string,
): string {
  const path = CompleteCurrentEventLivePaths.SESSIONS.replace(
    ":id",
    encodeURIComponent(eventId),
  );
  return `${path}?sessionId=${encodeURIComponent(sessionId)}`;
}

const CurrentEventLiveProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { eventId, event } = useCurrentEventLive();
  const { user } = useUser();
  const navigate = useNavigate();

  const { project, isLoading, isError } = useLiveEventProjectDetail(
    eventId ?? undefined,
    projectId,
  );
  const {
    groups: sessionGroups,
    unassignedGroup,
    isLoading: isLoadingSessions,
  } = useLiveEventProjectSessions(eventId ?? undefined, projectId);

  // A seção "Sessões" (LiveProjectSessionsSection) é especificamente sobre
  // sessões reais/agendadas — o bucket sem sessão (sessionMode "free") entra
  // só na lista de "Avaliações", que precisa mostrar TODOS os vínculos do
  // projeto, com ou sem sessão designada.
  const evaluationGroups = unassignedGroup?.projects.length
    ? [...sessionGroups, unassignedGroup]
    : sessionGroups;

  const backPath = eventId
    ? buildCurrentEventLivePath("PROJECTS", eventId)
    : "#";
  const isNotFound = isError || (!isLoading && !project);

  if (isLoading) {
    return (
      <div className={styles.loadingState}>
        <BaseLoader size={32} color="#999" />
      </div>
    );
  }

  if (isNotFound || !project || !eventId) {
    return (
      <div className={styles.content}>
        <ButtonLink
          to={backPath}
          variant="ghost"
          scheme="neutral"
          width="fit-content"
          leftIcon={HiArrowLeft}
        >
          Voltar para Projetos
        </ButtonLink>
        <EmptyStateFallback
          title="Projeto não encontrado"
          description="Esse projeto pode não existir mais neste evento, ou o link está incorreto."
          centered
        />
      </div>
    );
  }

  return (
    <div className={styles.content}>
      <ButtonLink
        to={backPath}
        variant="ghost"
        scheme="neutral"
        width="fit-content"
        leftIcon={HiArrowLeft}
      >
        Voltar para Projetos
      </ButtonLink>

      <div className={styles.headerWrapper}>
        <LiveProjectDetailHeader
          project={project}
          manageTo={event?.permissions.canManageResources ? buildProjectDetailPath(eventId, project.id) : undefined}
          onViewEvaluations={() =>
            navigate(buildEvaluationsPathWithProjectFilter(eventId, project.id))
          }
        />
      </div>

      <div className={styles.sections}>
        <LiveProjectDisciplinesSection disciplines={project.disciplines} />

        {/* Sem andamento visível (não gerencia nem avalia): sessões/avaliações viriam vazias e enganariam. */}
        {project.evaluationState !== null && (
          <>
            <LiveProjectSessionsSection
              groups={sessionGroups}
              isLoading={isLoadingSessions}
              onSelectSession={(sessionId) =>
                navigate(buildSessionsPathWithFocus(eventId, sessionId))
              }
            />

            <LiveProjectEvaluationsSection
              groups={evaluationGroups}
              isLoading={isLoadingSessions}
              canGrade={!!event?.permissions.canGrade}
              currentUserId={user?.id}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default CurrentEventLiveProjectDetailPage;
