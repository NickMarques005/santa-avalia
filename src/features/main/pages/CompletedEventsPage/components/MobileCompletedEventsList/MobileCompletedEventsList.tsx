import React, { useMemo } from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import styles from "./MobileCompletedEventsList.module.scss";
import { CompletedEventsListProps } from "./types";
import PublicEventCard from "@/shared/components/display/card/event/PublicEventCard";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import CompletedEventsFallback from "../CompletedEventsFallback";
import { PublicEventGradientLength } from "@/shared/constants/component/public-event.map.gradients";

const MobileCompletedEventsList: React.FC<CompletedEventsListProps> = ({
  events,
  isLoading = false,
  onLoadMore,
  hasMore = false,
  isLoadingMore = false,
}) => {
  const randomizedColorIndices = useMemo(() => {
    const n = Math.max(1, PublicEventGradientLength);
    return events.map(() => Math.floor(Math.random() * n));
  }, [events]);

  const paginatedSkeletonCount = Math.max(
    3,
    Math.floor((typeof window !== "undefined" ? window.innerWidth : 1200) / 320)
  );

  return (
    <div className={styles.mobileListWrapper}>
      <BaseList
        items={events}
        renderItem={(event, index) => (
          <PublicEventCard
            key={event.id ?? index}
            event={event}
            colorIndex={randomizedColorIndices[index]}
            compact={true}
            onClick={() => {}}
          />
        )}
        loadMore={onLoadMore}
        hasMore={hasMore}
        isLoadingMore={isLoadingMore}
        initialLoading={isLoading}
        paginatedSkeletonCount={paginatedSkeletonCount}
        initialLoadingComponent={<SkeletonCardList />}
        isEmpty={events.length === 0}
        emptyComponent={<CompletedEventsFallback />}
        gap={4}
      />
    </div>
  );
};

export default MobileCompletedEventsList;