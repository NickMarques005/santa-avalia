import React from "react";
import MyEventGridCard from "../MyEventGridCard";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import SkeletonEventCard from "@/shared/components/skeleton/cards/SkeletonEventCard";
import styles from "./MyEventsGrid.module.scss";
import { MyEventsGridProps } from "./types";
import VirtualizedGrid from "@/shared/components/grid/VirtualizedGrid";
import SkeletonCardGrid from "@/shared/components/skeleton/grid/SkeletonCardGrid";
import EmptyMyEventsFallback from "../../fallback/EmptyMyEventsFallback";
import { useUser } from "@/app/contexts/global/user/UserContext";

const MyEventsGrid: React.FC<MyEventsGridProps> = ({
  events,
  itemMinWidth = 280,
  gap = 12,
  initialLoading = false,
  hasMore = false,
  isLoadingMore = false,
  loadMore,
  isFilterActive = false,
  onSelectEvent
}) => {

  const { user: currentUser } = useUser();

  return (
    <div className={styles.myEventsGridWrapper}>
      <VirtualizedGrid<AcademicEvent>
        items={events}
        renderCard={(ev) => <MyEventGridCard currentUser={currentUser} key={ev.id} event={ev} onClick={() => onSelectEvent?.(ev)} />}
        minCardWidth={itemMinWidth}
        gap={gap}
        rowHeight={400}

        /* loading / skeletons */
        initialLoading={initialLoading && events.length === 0}
        reloadLoading={initialLoading && events.length > 0}

        initialLoadingComponent={
          <SkeletonCardGrid
            gridGap={12}
            cardMinWidth={itemMinWidth}
            gridClassName={styles.myEventsGrid}
            cardHeight="250px"
            SkeletonComponent={SkeletonEventCard}
          />
        }

        /* pagination / load more */
        hasMore={!!hasMore}
        isLoadingMore={!!isLoadingMore}
        loadMore={loadMore}

        /* make paginated loading show skeletons (like UserProfileGrid) */
        paginatedLoadingMode="skeleton"
        paginatedSkeletonRows={1}
        paginatedSkeletonItem={() => (
          <div style={{ padding: 6, boxSizing: "border-box" }}>
            <SkeletonEventCard />
          </div>
        )}

        /* virtual grid tuning (same defaults that funcionam no user grid) */
        overscan={2}
        autoLoadLimit={2}
        loadMoreThrottleMs={1050}

        isEmpty={events.length === 0}
        emptyComponent={<EmptyMyEventsFallback isFilterActive={isFilterActive} />}

        className={styles.myEventsGrid}
        containerStyle={{ width: "100%" }}
      />
    </div>
  );
};

export default MyEventsGrid;