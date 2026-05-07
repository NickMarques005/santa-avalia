import React from "react";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SkeletonEventCard from "@/shared/components/feedback/skeleton/card/SkeletonEventCard";
import styles from "./AvailableEventsList.module.scss";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { AvailableEventsListProps } from "./types";
import DefaultEventGridCard from "@/shared/components/display/card/event/DefaultEventGridCard/DefaultEventGridCard";
import { FaCalendarXmark } from "react-icons/fa6";

const AvailableEventsList: React.FC<AvailableEventsListProps> = ({
  events,
  isLoading = false,
  onSelectEvent,
  isFilterActive = false,
  hasMore = false,
  loadMore,
}) => {
  const { user: currentUser } = useUser();

  return (
    <div className={styles.eventsContent}>
      <VirtualizedGrid<AcademicEvent>
        items={events}
        renderCard={(event) => (
          <DefaultEventGridCard
            key={event.id}
            event={event}
            currentUser={currentUser}
            onClick={() => onSelectEvent?.(event)}
          />
        )}
        minCardWidth={280}
        gap={16}
        rowHeight={400}
        initialLoading={isLoading}
        initialLoadingComponent={
          <SkeletonCardGrid
            gridGap={16}
            cardMinWidth={280}
            gridClassName={styles.eventsGrid}
            cardHeight="400px"
            SkeletonRenderer={SkeletonEventCard}
          />
        }
        hasMore={!!hasMore}
        isLoadingMore={false}
        loadMore={loadMore}
        isEmpty={events.length === 0}
        emptyComponent={
          <div className={styles.emptyState}>
            <FaCalendarXmark size={64} color="#ccc" />
            <h3>Nenhum evento encontrado</h3>
            <p>
              {isFilterActive
                ? "Tente ajustar seus filtros de busca"
                : "Não há eventos disponíveis no momento"}
            </p>
          </div>
        }
        className={styles.eventsGrid}
        containerStyle={{
          width: "100%",
        }}
        overscan={2}
      />
    </div>
  );
};

export default AvailableEventsList;
