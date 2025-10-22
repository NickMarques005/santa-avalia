// src/features/desktop/sub-features/pending-events/components/PendingEventsGrid.tsx
import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/grid/BaseGrid";
import SkeletonPendingEventCard from "@/shared/components/skeleton/cards/SkeletonPendingEventCard";
import styles from "./PendingEventsGrid.module.scss";
import EmptyPendingEventsFallback from "../../fallback/EmptyPendingEventsFallback";
import PendingEventCard from "../../cards/PendingEventCard";
import { PendingEventGridProps } from "./types";

const PendingEventsGrid: React.FC<PendingEventGridProps> = ({ pendingEvents }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(t);
  }, [pendingEvents]);

  return (
    <BaseGrid
      items={pendingEvents}
      renderCard={(event) => (
        <div key={event.id} className={styles.cardWrapper}>
          <PendingEventCard event={event} />
        </div>
      )}
      isEmpty={pendingEvents.length === 0}
      emptyComponent={<EmptyPendingEventsFallback />}
      initialLoading={isLoading}
      paginatedLoadingComponent={
        <SkeletonPendingEventCard />
      }
      paginatedSkeletonCount={pendingEvents.length > 0 ? 1 : 3}
      minCardWidth={900}
      gap={24}
      wrapperClassName={styles.wrapper}
      className={styles.grid}
    />
  );
};

export default PendingEventsGrid;