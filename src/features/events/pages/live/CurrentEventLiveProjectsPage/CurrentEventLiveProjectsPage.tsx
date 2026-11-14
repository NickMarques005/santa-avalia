import React, { useCallback } from "react";
import styles from "./CurrentEventLiveProjectsPage.module.scss";
import type { LiveEventProjectItem } from "@/features/events/types/event.live.project.types";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import BaseList from "@/shared/components/display/list/BaseList";
import LiveEventHeader from "@/features/events/components/LiveEventHeader";
import LiveEventProjectCard from "@/features/events/components/_cards/LiveEventProjectCard";
import MobileLiveEventProjectListCard from "@/features/events/components/_cards/MobileLiveEventProjectListCard";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import LiveEventProjectControls from "./components/LiveEventProjectControls";
import { useLiveEventProjectControls } from "./hooks/useLiveEventProjectControls";
import images from "@/shared/utils/ui/images/images";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import { useLiveEventProjects } from "@/features/events/hooks/live";
import { useLoadMoreSentinel } from "@/shared/hooks/ui/scroll/useLoadMoreSentinel";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useEventNavigation } from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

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

  // A página já rola sozinha (ScreenFrame), então o "carregar mais" observa um
  // sentinel no fim da lista em vez do scroll de um container próprio.
  const handleLoadMore = useCallback(() => {
    if (!isLoadingMore) void loadMore();
  }, [isLoadingMore, loadMore]);
  const sentinelRef = useLoadMoreSentinel(hasMore, handleLoadMore);

  const isMineScope = controls.scopeControls.selected === "mine";
  const emptyDescription = controls.isFilterActive
    ? "Nenhum projeto corresponde à busca ou aos filtros aplicados."
    : isMineScope
      ? "Você ainda não foi designado para avaliar nenhum projeto — veja todos em Todos."
      : "Ainda não há projetos cadastrados neste evento.";
  const emptyComponent = (
    <EmptyStateFallback
      title="Nenhum projeto encontrado"
      description={emptyDescription}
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
        sessionFilterControls={controls.sessionFilterControls}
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
              />
            )}
            isEmpty={!isLoading && projects.length === 0}
            emptyComponent={emptyComponent}
            initialLoading={isLoading}
            minCardWidth={PROJECT_CARD_MIN_WIDTH}
            gap={PROJECT_GRID_GAP}
            initialLoadingComponent={
              <SkeletonCardGrid
                gridGap={PROJECT_GRID_GAP}
                cardMinWidth={PROJECT_CARD_MIN_WIDTH}
                cardHeight="300px"
              />
            }
            hasMore={hasMore}
            isLoadingMore={isLoadingMore}
            loadMore={loadMore}
          />
        )}

        <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />
      </div>
    </div>
  );
};

export default CurrentEventLiveProjectsPage;
