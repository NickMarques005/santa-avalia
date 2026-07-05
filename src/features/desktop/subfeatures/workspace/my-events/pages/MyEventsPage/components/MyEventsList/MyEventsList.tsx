import React from "react";
import type { MyEventItem } from "@/shared/types/features/event/event.item.types";
import SkeletonMyEventListCard from "@/shared/components/feedback/skeleton/card/event/SkeletonMyEventListCard";
import SkeletonMobileMyEventListCard from "@/shared/components/feedback/skeleton/card/event/SkeletonMobileMyEventListCard";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./MyEventsList.module.scss";
import { MyEventsListProps } from "./types";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import EmptyMyEventsFallback from "../EmptyMyEventsFallback";
import { useUser } from "@/app/contexts/global/user/UserContext";
import MobileMyEventListCard from "@/shared/components/display/card/event/MobileMyEventListCard";
import MyEventListCard from "@/shared/components/display/card/event/MyEventListCard";

const MyEventsList: React.FC<MyEventsListProps> = ({
  events,
  itemHeight = 180,
  initialLoading = false,
  hasMore = false,
  isLoadingMore = false,
  onLoadMore,
  isFilterActive = false,
}) => {
  const { user: currentUser } = useUser();
  const { isMobileLargeDown } = useResponsive();
  const cardHeight = isMobileLargeDown ? 102 : itemHeight;

  return (
    <div className={styles.eventsListWrapper}>
      <div className={styles.eventsListContainer}>
        <VirtualizedList<MyEventItem>
          items={events}
          itemHeight={cardHeight}
          gap={4}
          overscan={6}
          renderItem={(event) =>
            isMobileLargeDown ? (
              <MobileMyEventListCard
                currentUser={currentUser}
                key={event.id}
                event={event}
              />
            ) : (
              <MyEventListCard
                currentUser={currentUser}
                itemHeight={itemHeight}
                key={event.id}
                event={event}
              />
            )
          }
          initialLoading={initialLoading}
          skeletonItem={
            isMobileLargeDown ? (
              <SkeletonMobileMyEventListCard />
            ) : (
              <SkeletonMyEventListCard />
            )
          }
          initialSkeletonCount={6}
          hasMore={!!hasMore}
          isLoadingMore={!!isLoadingMore}
          onLoadMore={onLoadMore}
          emptyComponent={
            <EmptyMyEventsFallback isFilterActive={isFilterActive} />
          }
          containerStyle={{ width: "100%" }}
        />
      </div>
    </div>
  );
};

export default MyEventsList;
