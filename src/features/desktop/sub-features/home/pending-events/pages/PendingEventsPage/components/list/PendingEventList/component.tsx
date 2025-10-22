import PendingEventCard from "../../cards/PendingEventCard";
import styles from "./PendingEventList.module.scss";
import BaseList from "@/shared/components/list/BaseList";
import { useEffect, useState } from "react";
import SkeletonPendingEventCard from "@/shared/components/skeleton/cards/SkeletonPendingEventCard";
import EmptyPendingEventsFallback from "../../fallback/EmptyPendingEventsFallback";
import { PendingEventListProps } from "./types";
import SkeletonCardList from "@/shared/components/skeleton/list/SkeletonCardList";

const PendingEventList = ({ pendingEvents }: PendingEventListProps) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [pendingEvents]);

  return (
    <BaseList
      items={pendingEvents}
      renderItem={(event) => <PendingEventCard key={event.id} event={event} />}
      isEmpty={pendingEvents.length === 0}
      containerClassName={styles.eventsListContainer}
      emptyComponent={<EmptyPendingEventsFallback />}
      initialLoading={isLoading}
      paginatedSkeletonCount={3}
      paginatedSkeletonItem={<SkeletonPendingEventCard />}
      initialLoadingComponent={<SkeletonCardList SkeletonComponent={SkeletonPendingEventCard} cardHeight={"348px"} />}
    />
  );
};

export default PendingEventList;