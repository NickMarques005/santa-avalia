import React from "react";
import { LuCalendarClock } from "react-icons/lu";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import MyEventGridCard from "@/shared/components/display/card/event/MyEventGridCard";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SkeletonMyEventGridCard from "@/shared/components/feedback/skeleton/card/event/SkeletonMyEventGridCard";
import { useUser } from "@/app/contexts/global/user/UserContext";
import type { MyEventItem } from "@/shared/types/features/event/event.item.types";
import { MyEventsAwaitingDateGridProps } from "./types";
import styles from "./MyEventsAwaitingDateGrid.module.scss";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";

const EVENT_CARD_HEIGHT = 300;

const MyEventsAwaitingDateGrid: React.FC<MyEventsAwaitingDateGridProps> = ({
  events,
  isLoading = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) => {
  const { user: currentUser } = useUser();
  const isEmpty = !isLoading && events.length === 0;

  return (
    <BaseGrid<MyEventItem>
      items={events}
      renderCard={(event) => (
        <MyEventGridCard
          key={event.id}
          event={event}
          currentUser={currentUser}
        />
      )}
      minCardWidth={240}
      gap={12}
      initialLoading={isLoading}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={12}
          cardMinWidth={240}
          cardHeight={`${EVENT_CARD_HEIGHT}px`}
          SkeletonRenderer={SkeletonMyEventGridCard}
        />
      }
      isEmpty={isEmpty}
      emptyComponent={
        <EmptyStateFallback
          icon={<LuCalendarClock aria-hidden="true" />}
          title="Nenhum evento aguardando data"
          description="Eventos sem data definida aparecem aqui até serem agendados."
          size="small"
          variant="minimal"
        />
      }
      usePagination={totalPages > 1}
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      wrapperClassName={styles.grid}
    />
  );
};

export default MyEventsAwaitingDateGrid;
