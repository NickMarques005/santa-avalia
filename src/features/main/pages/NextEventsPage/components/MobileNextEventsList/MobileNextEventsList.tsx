import React, { useMemo } from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import styles from "./MobileNextEventsList.module.scss";
import { NextEventsListProps } from "./types";
import PublicEventCard from "@/shared/components/display/card/event/PublicEventCard";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import NextEventsFallback from "../NextEventsFallback";
import { PublicEventGradientLength } from "@/shared/constants/component/public-event.map.gradients";

const MobileNextEventsList: React.FC<NextEventsListProps> = ({
  events,
  isLoading = false,
  onLoadMore,
  hasMore = false,
  isLoadingMore = false,
}) => {
  // índices aleatórios para escolher gradiente por item (recalcula quando events muda)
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
        paginatedSkeletonItem={undefined}
        initialLoadingComponent={<SkeletonCardList />}
        paginatedLoadingComponent={undefined}
        isEmpty={events.length === 0}
        emptyComponent={<NextEventsFallback />}
        gap={4}
      />
    </div>
  );
};

export default MobileNextEventsList;