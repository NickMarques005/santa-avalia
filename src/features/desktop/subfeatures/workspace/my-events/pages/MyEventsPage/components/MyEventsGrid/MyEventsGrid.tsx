import React from "react";
import MyEventGridCard from "@/features/events/components/_cards/MyEventGridCard";
import type { MyEventItem } from "@/features/events/types/event.item.types";
import styles from "./MyEventsGrid.module.scss";
import { MyEventsGridProps } from "./types";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import { useUser } from "@/app/contexts/global/user/UserContext";
import EmptyMyEventsFallback from "../EmptyMyEventsFallback";
import SkeletonMyEventGridCard from "@/shared/components/feedback/skeleton/card/event/SkeletonMyEventGridCard";

// altura mínima/estimativa da linha; cards com mais conteúdo esticam a linha
const EVENT_CARD_HEIGHT = 300;

const MyEventsGrid: React.FC<MyEventsGridProps> = ({
  events,
  itemMinWidth = 240,
  gap = 12,
  initialLoading = false,
  hasMore = false,
  isLoadingMore = false,
  loadMore,
  isFilterActive = false,
}) => {
  const { user: currentUser } = useUser();

  return (
    <div className={styles.myEventsGridWrapper}>
      <VirtualizedGrid<MyEventItem>
        items={events}
        renderCard={(ev) => (
          <MyEventGridCard currentUser={currentUser} key={ev.id} event={ev} />
        )}
        minCardWidth={itemMinWidth}
        gap={gap}
        rowHeight={EVENT_CARD_HEIGHT}
        initialLoading={initialLoading && events.length === 0}
        reloadLoading={initialLoading && events.length > 0}
        skeletonItem={<SkeletonMyEventGridCard />}
        initialSkeletonCount={2}
        hasMore={!!hasMore}
        isLoadingMore={!!isLoadingMore}
        loadMore={loadMore}
        paginatedLoadingMode="skeleton"
        paginatedSkeletonRows={2}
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
