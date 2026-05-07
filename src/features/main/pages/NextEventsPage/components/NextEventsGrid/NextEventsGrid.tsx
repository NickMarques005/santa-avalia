import React, { useMemo } from 'react';
import BaseGrid from '@/shared/components/display/grid/BaseGrid';
import styles from './NextEventsGrid.module.scss';
import PendingEventCard from '@/shared/components/display/card/event/PublicEventCard';
import SkeletonCardGrid from '@/shared/components/feedback/skeleton/grid/SkeletonCardGrid';
import { PublicEventGradientLength } from '@/shared/constants/component/public-event.map.gradients';
import { NextEventsGridProps } from './types';
import NextEventsFallback from '../NextEventsFallback';

const NextEventsGrid: React.FC<NextEventsGridProps> = ({
  events,
  isLoading = false,
  onLoadMore,
  hasMore = false,
  isLoadingMore = false,
}) => {
  const rowHeight = 330;
    const randomizedColorIndices = useMemo(() => {
      const gradientsCount = Math.max(1, PublicEventGradientLength);
      return events.map(() => Math.floor(Math.random() * gradientsCount));
    }, [events]);

  const paginatedSkeletonCount = Math.max(
    3,
    Math.floor((typeof window !== 'undefined' ? window.innerWidth : 1200) / 320)
  );

  return (
    <div className={styles.gridWrapper}>
      <BaseGrid
        items={events}
        renderCard={(event, index) => (
          <PendingEventCard
            key={event.id ?? index}
            event={event}
            colorIndex={randomizedColorIndices[index]}
          />
        )}
        initialLoading={isLoading}
        isEmpty={events.length === 0}
        emptyComponent={
          <NextEventsFallback />
        }
        minCardWidth={280}
        gap={8}
        loadMore={onLoadMore}
        hasMore={hasMore}
        isLoadingMore={isLoadingMore}
        autoLoadLimit={3}
        paginatedSkeletonCount={paginatedSkeletonCount}
        paginatedSkeletonRows={2}
        initialLoadingComponent={
          <SkeletonCardGrid
            gridGap={8}
            cardMinWidth={280}
            cardHeight={`${rowHeight - 20}px`}
            gridClassName={styles.grid}
          />
        }
        className={styles.grid}
        wrapperClassName={styles.gridWrapperInner}
      />
    </div>
  );
};

export default NextEventsGrid;
