import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonAppEventGridCard from "@/shared/components/feedback/skeleton/card/event/SkeletonAppEventGridCard";
import SkeletonAppEventListCard from "@/shared/components/feedback/skeleton/card/event/SkeletonAppEventListCard";
import SkeletonMobileAppEventListCard from "@/shared/components/feedback/skeleton/card/event/SkeletonMobileAppEventListCard";
import { useUser } from "@/app/contexts/global/user/UserContext";
import type { AppEventItem } from "@/shared/types/event/event.item.types";
import type { AvailableEventsViewRendererProps } from "./types";
import styles from "./AvailableEventsViewRenderer.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AppEventGridCard from "@/features/events/subfeatures/view/pages/AvailableEventsPage/components/AppEventGridCard";
import AppEventListCard from "@/features/events/subfeatures/view/pages/AvailableEventsPage/components/AppEventListCard";
import MobileAppEventListCard from "@/features/events/subfeatures/view/pages/AvailableEventsPage/components/MobileAppEventListCard";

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
  const layoutGap = isMobileLargeDown ? 4 : 8;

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
        skeletonItem={
          isMobileLargeDown ? <SkeletonMobileAppEventListCard /> : <SkeletonAppEventListCard />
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
      skeletonCard={<SkeletonAppEventGridCard />}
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
