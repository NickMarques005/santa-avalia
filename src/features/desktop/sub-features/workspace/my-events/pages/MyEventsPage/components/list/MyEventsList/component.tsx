import React from "react";
import MyEventListCard from "../MyEventListCard";
import MobileMyEventListCard from "../MobileMyEventListCard";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import SkeletonHorizontalEventCard from "@/shared/components/skeleton/cards/SkeletonHorizontalEventCard";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./MyEventsList.module.scss";
import { MyEventsListProps } from "./types";
import VirtualizedList from "@/shared/components/list/VirtualizedList";
import EmptyMyEventsFallback from "../../fallback/EmptyMyEventsFallback";
import SkeletonCardList from "@/shared/components/skeleton/list/SkeletonCardList";
import { useUser } from "@/app/contexts/global/user/UserContext";

const MyEventsList: React.FC<MyEventsListProps> = ({
  events,
  itemHeight = 180,
  initialLoading = false,
  hasMore = false,
  isLoadingMore = false,
  onLoadMore,
  isFilterActive = false,
  onSelectEvent
}) => {

  const { user: currentUser } = useUser();
  const { isMobileLargeDown } = useResponsive();

  return (
    <div className={styles.eventsListWrapper}>
      <div className={styles.eventsListContainer}>
        <VirtualizedList<AcademicEvent>
          items={events}
          itemHeight={itemHeight}
          gap={4}
          overscan={6}
          renderItem={(event) =>
            isMobileLargeDown ? (
              <MobileMyEventListCard currentUser={currentUser} key={event.id} event={event} onClick={() => onSelectEvent?.(event)} />
            ) : (
              <MyEventListCard currentUser={currentUser} itemHeight={itemHeight} key={event.id} event={event} onClick={() => onSelectEvent?.(event)} />
            )
          }
          initialLoading={initialLoading}
          initialLoadingComponent={<SkeletonCardList
            cardHeight={"220px"}
            SkeletonComponent={SkeletonHorizontalEventCard}
          />}
          hasMore={!!hasMore}
          isLoadingMore={!!isLoadingMore}
          onLoadMore={onLoadMore}
          emptyComponent={<EmptyMyEventsFallback isFilterActive={isFilterActive} />}
          paginatedLoadingComponent={<div style={{ padding: 12 }}>Carregando…</div>}
          paginatedSkeletonCount={3}
          paginatedSkeletonItem={<SkeletonHorizontalEventCard />}
        />
      </div>
    </div>
  );
};

export default MyEventsList;