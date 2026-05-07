import React from "react";
import styles from "./AllEventsGrid.module.scss";
import { AllEventsGridProps } from "./types";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import BaseEventCard from "@/shared/components/display/card/event/BaseEventCard/BaseEventCard";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { mapPublicEventToCardData } from "@/features/main/helpers/public-event-mappers";
import images from "@/shared/utils/ui/images/images";
import { eventViewPath } from "@/shared/constants/paths/main/publicEventPaths";

const ROW_HEIGHT = 330;

const AllEventsGrid: React.FC<AllEventsGridProps> = ({
  events,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
  isSearchActive = false,
}) => {
  const emptyComponent = isSearchActive ? (
    <EmptyStateFallback
      title="Nenhum resultado encontrado"
      description="Tente ajustar a busca ou os filtros para encontrar eventos."
      illustrationSrc={images.state_images.illustrations.large_not_found}
      illustrationAlt="Ilustração de nenhum resultado encontrado"
      size="medium"
      showCircularBackground
      centered
    />
  ) : (
    <EmptyStateFallback
      title="Nenhum evento encontrado"
      description="Não há eventos para os filtros selecionados."
      illustrationSrc={images.state_images.illustrations.small_calendar_empty}
      illustrationAlt="Ilustração de nenhum evento encontrado"
      size="medium"
      showCircularBackground
      centered
    />
  );

  return (
    <div className={styles.gridWrapper}>
      <BaseGrid
        items={events}
        renderCard={(event, index) => (
          <BaseEventCard
            key={event.id ?? index}
            event={mapPublicEventToCardData(event)}
            index={index}
            to={eventViewPath(event.name, event.id)}
          />
        )}
        initialLoading={isLoading}
        isEmpty={events.length === 0}
        emptyComponent={emptyComponent}
        minCardWidth={220}
        gap={12}
        maxColumns={4}
        initialLoadingComponent={
          <SkeletonCardGrid
            gridGap={12}
            cardMinWidth={220}
            cardHeight={`${ROW_HEIGHT - 20}px`}
            gridClassName={styles.grid}
          />
        }
        className={styles.grid}
        wrapperClassName={styles.gridWrapperInner}
        usePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        paginationSize="md"
        paginationMaxVisiblePages={8}
        paginationShowFirstLast
      />
    </div>
  );
};

export default AllEventsGrid;