import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./CurrentEventLiveProjectsPage.module.scss";
import type { LiveEventProjectItem } from "@/features/events/types/event.live.project.types";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import BaseList from "@/shared/components/display/list/BaseList";
import LiveEventHeader from "@/features/events/subfeatures/live/components/LiveEventHeader";
import LiveEventProjectCard from "@/features/events/subfeatures/live/components/LiveEventProjectCard";
import MobileLiveEventProjectListCard from "@/features/events/subfeatures/live/pages/CurrentEventLiveProjectsPage/components/MobileLiveEventProjectListCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import LiveEventProjectControls from "./components/LiveEventProjectControls";
import { useLiveEventProjectControls } from "./hooks/useLiveEventProjectControls";
import images from "@/shared/utils/ui/images/images";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { useLiveEventProjects } from "@/features/events/subfeatures/live/hooks";
import { useLoadMoreSentinel } from "@/shared/hooks/ui/scroll/useLoadMoreSentinel";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useEventNavigation } from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { buildProjectDetailPath, getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { buildLiveEvaluationsPathForProject } from "@/features/events/subfeatures/live/helpers/liveProjectPaths";
import { resolveLiveUrlTargets, type ResolvedLiveUrlTargets } from "@/features/events/subfeatures/live/helpers/liveUrlTargets";
import type { LiveProjectCardAction } from "@/features/events/subfeatures/live/components/LiveEventProjectCard/types";
import { LuUserX } from "react-icons/lu";
import { useMarkProjectNoShow } from "@/features/evaluations/services/useMarkProjectNoShow.api";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useResourceToast } from "@/shared/hooks/toast/useResourceToast";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";

// Lista vazia: com sessão/projeto na URL o texto fala deles pelo nome; senão, o genérico de antes.
function describeEmptyProjects(urlTargets: ResolvedLiveUrlTargets, hasOtherFilters: boolean, isMineScope: boolean) {
  const { hasSessions, hasProjects, missingSessions, missingProjects, sessionList, projectList, isPluralSessions, isPluralProjects } = urlTargets;
  const others = hasOtherFilters ? " com a busca e os outros filtros aplicados" : "";
  const sessions = `${isPluralSessions ? "sessões" : "sessão"} ${sessionList}`;

  if (missingProjects)
    return {
      title: isPluralProjects ? "Projetos não encontrados" : "Projeto não encontrado",
      description: "O projeto do link não participa mais deste evento — pode ter sido removido ou despublicado.",
    };
  if (missingSessions)
    return {
      title: isPluralSessions ? "Sessões não encontradas" : "Sessão não encontrada",
      description: "A sessão do link não existe mais neste evento.",
    };
  if (hasSessions && hasProjects)
    return {
      title: "Nenhum projeto nesse recorte",
      description: `${projectList} não ${isPluralProjects ? "aparecem" : "aparece"} ${isPluralSessions ? "nas" : "na"} ${sessions}${others}.`,
    };
  if (hasSessions)
    return {
      title: isPluralSessions ? "Nenhum projeto nestas sessões" : "Nenhum projeto nesta sessão",
      description: hasOtherFilters
        ? `Nenhum projeto ${isPluralSessions ? "das" : "da"} ${sessions} corresponde à busca ou aos outros filtros.`
        : `Ainda não há projetos vinculados ${isPluralSessions ? "às" : "à"} ${sessions}.`,
    };
  if (hasProjects)
    return {
      title: isPluralProjects ? "Projetos fora do filtro" : "Projeto fora do filtro",
      description: `${projectList} não ${isPluralProjects ? "correspondem" : "corresponde"} à busca ou aos outros filtros.`,
    };
  return {
    title: "Nenhum projeto encontrado",
    description: hasOtherFilters
      ? "Nenhum projeto corresponde à busca ou aos filtros aplicados."
      : isMineScope
        ? "Você ainda não foi designado para avaliar nenhum projeto — veja todos em Todos."
        : "Ainda não há projetos cadastrados neste evento.",
  };
}

// Mesmos valores na grid real e no skeleton, para o número de colunas por linha bater.
const PROJECT_CARD_MIN_WIDTH = 260;
const PROJECT_GRID_GAP = 16;

const CurrentEventLiveProjectsPage: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const { event } = useCurrentEventLive();
  const { navigateToEventLiveProjectDetail } = useEventNavigation();
  const controls = useLiveEventProjectControls();
  const {
    projects,
    summary,
    facets,
    targets,
    isLoading,
    isLoadingMore,
    hasMore,
    loadMore,
  } = useLiveEventProjects(event?.id, controls.queryParams);

  const handleOpenProject = useCallback(
    (project: LiveEventProjectItem) => {
      if (!event) return;
      navigateToEventLiveProjectDetail(event.id, project.id);
    },
    [event, navigateToEventLiveProjectDetail],
  );

  const navigate = useNavigate();
  const canManageResources = event?.permissions.canManageResources === true;
  const canManageEvaluations = event?.permissions.canManageEvaluations === true;
  const markProjectNoShow = useMarkProjectNoShow();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { success, error } = useResourceToast();
  const confirmProjectNoShow = useCallback(
    (eventId: string, project: LiveEventProjectItem) =>
      void confirmAndRun(
        () =>
          markProjectNoShow
            .mutateAsync({ eventId, projectId: project.id })
            .then(() =>
              success({ title: "Grupo não compareceu", message: `Todas as avaliações pendentes de ${project.name} foram encerradas.` }),
            )
            .catch((err) => error({ title: "Não foi possível marcar o projeto", message: err.message })),
        {
          title: "Marcar o grupo como não compareceu?",
          description: `Todas as avaliações pendentes de "${project.name}" ficam como não compareceu e as vagas abertas são encerradas. O projeto fica sem nota.`,
          confirmText: "Marcar não compareceu",
          icon: LuUserX,
          danger: true,
          keepOpenWhileRunning: true,
          acknowledgementLabel: "Confirmo que o grupo não se apresentou.",
        },
      ),
    [confirmAndRun, markProjectNoShow, success, error],
  );
  const handleProjectAction = useCallback(
    (action: LiveProjectCardAction, project: LiveEventProjectItem) => {
      if (!event) return;
      if (action === "noShow") confirmProjectNoShow(event.id, project);
      else if (action === "open") navigateToEventLiveProjectDetail(event.id, project.id);
      else if (action === "evaluations") navigate(buildLiveEvaluationsPathForProject(event.id, project.id));
      else navigate(buildProjectDetailPath(event.id, project.id));
    },
    [event, navigate, navigateToEventLiveProjectDetail, confirmProjectNoShow],
  );

  // A página já rola sozinha (ScreenFrame), então o "carregar mais" observa um
  // sentinel no fim da lista em vez do scroll de um container próprio.
  const handleLoadMore = useCallback(() => {
    if (!isLoadingMore) void loadMore();
  }, [isLoadingMore, loadMore]);
  const sentinelRef = useLoadMoreSentinel(hasMore, handleLoadMore);

  const isMineScope = controls.scopeControls.selected === "mine";
  const urlTargets = resolveLiveUrlTargets({
    sessionIds: controls.sessionIds,
    projectIds: controls.projectIds,
    targets,
    isResolving: isLoading,
  });
  const empty = describeEmptyProjects(urlTargets, controls.hasOtherFilters || (urlTargets.hasAny && isMineScope), isMineScope);
  const emptyComponent = (
    <EmptyStateFallback
      title={empty.title}
      description={empty.description}
      illustrationSrc={images.state_images.illustrations.small_calendar_empty}
      size="small"
      showCircularBackground={true}
      centered={true}
    />
  );

  return (
    <div className={styles.container}>
      <LiveEventHeader
        title="Projetos do Evento"
        description="Visualize os projetos participantes — a avaliação acontece na aba Avaliações"
      />

      <LiveEventProjectControls
        scopeControls={controls.scopeControls}
        searchControls={controls.searchControls}
        disciplineFilterControls={controls.disciplineFilterControls}
        sessionFilterControls={controls.sessionSheetControls}
        targetPills={urlTargets.buildPills(controls.removeTarget)}
        stateFilterControls={controls.stateFilterControls}
        sorterControls={controls.sorterControls}
        facets={facets}
        summary={summary}
        isFilterActive={controls.isFilterActive}
        onClearFilters={controls.resetFilters}
        manageProjectsTo={
          event?.permissions.canManageResources ? getCompleteResourcePath(event.id, "PROJECTS") : undefined
        }
      />

      <div className={styles.gridWrapper}>
        {isMobileLargeDown ? (
          <BaseList
            items={projects}
            renderItem={(project) => (
              <MobileLiveEventProjectListCard
                key={project.id}
                project={project}
                onClick={handleOpenProject}
              />
            )}
            isEmpty={!isLoading && projects.length === 0}
            emptyComponent={emptyComponent}
            initialLoading={isLoading}
            skeletonCardHeight="88px"
            gap={8}
            hasMore={hasMore}
            isLoadingMore={isLoadingMore}
            loadMore={loadMore}
          />
        ) : (
          <BaseGrid
            items={projects}
            renderCard={(project) => (
              <LiveEventProjectCard
                key={project.id}
                project={project}
                className={styles.projectCard}
                onClick={handleOpenProject}
                onAction={handleProjectAction}
                canManage={canManageResources}
                canManageEvaluations={canManageEvaluations}
              />
            )}
            isEmpty={!isLoading && projects.length === 0}
            emptyComponent={emptyComponent}
            initialLoading={isLoading}
            minCardWidth={PROJECT_CARD_MIN_WIDTH}
            gap={PROJECT_GRID_GAP}
            skeletonCardHeight={300}
            hasMore={hasMore}
            isLoadingMore={isLoadingMore}
            loadMore={loadMore}
          />
        )}

        <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />
      </div>
      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default CurrentEventLiveProjectsPage;
