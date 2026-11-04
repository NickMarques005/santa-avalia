import React from "react";
import styles from "./AllEventsGrid.module.scss";
import { AllEventsGridProps } from "./types";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import BaseEventCard from "@/features/events/components/_cards/BaseEventCard/BaseEventCard";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { mapPublicEventToCardData } from "@/features/main/helpers/public-event-mappers";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";
import images from "@/shared/utils/ui/images/images";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import clsx from "clsx";

const ROW_HEIGHT = 330;

const AllEventsGrid: React.FC<AllEventsGridProps> = ({
  events,
  isLoading = false,
  isFetching = false,
  isError = false,
  error,
  onRetry,
  currentPage,
  totalPages,
  onPageChange,
  isSearchActive = false,
}) => {
  // Falha sem nada para mostrar (se a lista anterior segue na tela, ela continua visível).
  if (isError && events.length === 0 && !isLoading) {
    return (
      <div className={styles.gridWrapper}>
        <PublicRequestErrorState
          error={error}
          subject="os eventos"
          onRetry={() => onRetry?.()}
          isRetrying={isFetching}
        />
      </div>
    );
  }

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
    <div className={clsx(styles.gridWrapper, isFetching && !isLoading && styles.fetching)}>
      <BaseGrid
        items={events}
        renderCard={(event, index) => (
          <BaseEventCard
            key={event.id ?? index}
            event={mapPublicEventToCardData(event)}
            index={index}
            to={eventViewPath(event.slug)}
          />
        )}
        initialLoading={isLoading}
        reloadLoading={isFetching && !isLoading}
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