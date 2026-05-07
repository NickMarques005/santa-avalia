import React from "react";
import MyEventGridCard from "../MyEventGridCard";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import SkeletonEventCard from "@/shared/components/feedback/skeleton/card/SkeletonEventCard";
import styles from "./MyEventsGrid.module.scss";
import { MyEventsGridProps } from "./types";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import { useUser } from "@/app/contexts/global/user/UserContext";
import EmptyMyEventsFallback from "../EmptyMyEventsFallback";

const EVENT_CARD_HEIGHT = 290;

const MyEventsGrid: React.FC<MyEventsGridProps> = ({
  events,
  itemMinWidth = 240,
  gap = 12,
  initialLoading = false,
  hasMore = false,
  isLoadingMore = false,
  loadMore,
  isFilterActive = false,
  onSelectEvent,
}) => {
  const { user: currentUser } = useUser();

  return (
    <div className={styles.myEventsGridWrapper}>
      <VirtualizedGrid<AcademicEvent>
        items={events}
        renderCard={(ev) => (
          <MyEventGridCard
            currentUser={currentUser}
            key={ev.id}
            event={ev}
            onClick={() => onSelectEvent?.(ev)}
          />
        )}
        minCardWidth={itemMinWidth}
        gap={gap}
        rowHeight={EVENT_CARD_HEIGHT}
        initialLoading={initialLoading && events.length === 0}
        reloadLoading={initialLoading && events.length > 0}
        initialLoadingComponent={
          <SkeletonCardGrid
            gridGap={12}
            cardMinWidth={itemMinWidth}
            gridClassName={styles.myEventsGrid}
            cardHeight={EVENT_CARD_HEIGHT}
            SkeletonComponent={SkeletonEventCard}
          />
        }
        hasMore={!!hasMore}
        isLoadingMore={!!isLoadingMore}
        loadMore={loadMore}
        paginatedLoadingMode="skeleton"
        paginatedSkeletonRows={2}
        paginatedSkeletonItem={() => (
          <div style={{ padding: 6, boxSizing: "border-box" }}>
            <SkeletonEventCard />
          </div>
        )}
        overscan={2}
        autoLoadLimit={2}
        loadMoreThrottleMs={1050}
        isEmpty={events.length === 0}
        emptyComponent={
          <EmptyMyEventsFallback isFilterActive={isFilterActive} />
        }
        className={styles.myEventsGrid}
        containerStyle={{ width: "100%" }}
        maxColumns={5}
      />
    </div>
  );
};

export default MyEventsGrid;
