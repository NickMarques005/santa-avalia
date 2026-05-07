import React, { useState, useEffect } from "react";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import DefaultEventActivityCard from "@/shared/components/display/card/activity/DefaultEventActivityCard";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import { ActivityBase } from "@/shared/types/features/activity/activity.types";
import styles from "./EventActivityList.module.scss";
import EventActivitiesFallback from "../EventActivityFallback";
import { EventActivityListProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const EventActivitiesList: React.FC<EventActivityListProps> = ({
  activities,
  eventName,
  onActivityClick,
  initialLoading = false,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(initialLoading);
  const { isMobileLargeDown, isTabletDown } = useResponsive();

  useEffect(() => {
    if (initialLoading) {
      const timer = setTimeout(() => setIsLoading(false), 1200);
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, [initialLoading, activities]);

  const compact = Boolean(isMobileLargeDown);
  const mediumSize = Boolean(isTabletDown);
  const itemHeight = compact ? 150 : mediumSize ? 160 : 140;

  return (
    <div className={styles.listContainer}>
      <VirtualizedList<ActivityBase>
        items={activities ?? []}
        itemHeight={itemHeight}
        gap={8}
        overscan={5}
        renderItem={(activity) => (
          <DefaultEventActivityCard
            key={activity.id}
            activity={activity}
            eventName={eventName}
            onClick={() => onActivityClick?.(activity)}
            showEventName={false}
            compact={compact}
            className={styles.activityCard}
          />
        )}
        initialLoading={isLoading}
        initialLoadingComponent={
          <SkeletonCardList items={5} cardHeight={`${itemHeight}px`} />
        }
        isEmpty={!activities || activities.length === 0}
        emptyComponent={<EventActivitiesFallback />}
        hasMore={false}
        className={styles.activitiesList}
      />
    </div>
  );
};

export default EventActivitiesList;
