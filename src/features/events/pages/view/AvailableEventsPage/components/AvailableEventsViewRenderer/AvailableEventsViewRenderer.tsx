import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import SkeletonAppEventGridCard from "@/shared/components/feedback/skeleton/card/event/SkeletonAppEventGridCard";
import SkeletonAppEventListCard from "@/shared/components/feedback/skeleton/card/event/SkeletonAppEventListCard";
import SkeletonMobileAppEventListCard from "@/shared/components/feedback/skeleton/card/event/SkeletonMobileAppEventListCard";
import { useUser } from "@/app/contexts/global/user/UserContext";
import type { AppEventItem } from "@/shared/types/features/event/event.item.types";
import type { AvailableEventsViewRendererProps } from "./types";
import styles from "./AvailableEventsViewRenderer.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AppEventGridCard from "@/shared/components/display/card/event/AppEventGridCard";
import AppEventListCard from "@/shared/components/display/card/event/AppEventListCard";
import MobileAppEventListCard from "@/shared/components/display/card/event/MobileAppEventListCard";

const EVENT_CARD_HEIGHT = 400;

const AvailableEventsViewRenderer: React.FC<
  AvailableEventsViewRendererProps
> = ({
  viewMode,
  pageEvents,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const { user: currentUser } = useUser();
  const isEmpty = !isLoading && pageEvents.length === 0;
  const { isMobileLargeDown } = useResponsive();
  const layoutGap = isMobileLargeDown ? 8 : 16;

  if (viewMode === "list") {
    return (
      <BaseList<AppEventItem>
        items={pageEvents}
        renderItem={(event) =>
          isMobileLargeDown ? (
            <MobileAppEventListCard
              key={event.id}
              event={event}
              currentUser={currentUser}
            />
          ) : (
            <AppEventListCard
              key={event.id}
              event={event}
              currentUser={currentUser}
            />
          )
        }
        gap={layoutGap}
        initialLoading={isLoading}
        initialLoadingComponent={
          isMobileLargeDown ? (
            <SkeletonCardList
              cardHeight="90px"
              SkeletonRenderer={SkeletonMobileAppEventListCard}
            />
          ) : (
            <SkeletonCardList
              cardHeight="160px"
              SkeletonRenderer={SkeletonAppEventListCard}
            />
          )
        }
        isEmpty={isEmpty}
        usePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        containerClassName={styles.viewContainer}
      />
    );
  }

  return (
    <BaseGrid<AppEventItem>
      items={pageEvents}
      renderCard={(event) => (
        <AppEventGridCard
          key={event.id}
          event={event}
          currentUser={currentUser}
        />
      )}
      minCardWidth={280}
      gap={layoutGap}
      initialLoading={isLoading}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={layoutGap}
          cardMinWidth={280}
          cardHeight={`${EVENT_CARD_HEIGHT}px`}
          SkeletonRenderer={SkeletonAppEventGridCard}
        />
      }
      isEmpty={isEmpty}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      wrapperClassName={styles.viewContainer}
    />
  );
};

export default AvailableEventsViewRenderer;
