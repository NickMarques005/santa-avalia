import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import AdminEventGridCard from "../_cards/AdminEventGridCard";
import AdminEventListCard from "../_cards/AdminEventListCard";
import type { AdminEventCardEvent } from "../_cards/adminEventCard.types";
import type { AdminEventsViewRendererProps } from "./types";
import styles from "./AdminEventsViewRenderer.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const EVENT_CARD_HEIGHT = 300;

const AdminEventsViewRenderer: React.FC<AdminEventsViewRendererProps> = ({
  viewMode,
  mode,
  events,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
  selectionMode = false,
  selectedIds,
  pendingIds,
  onToggleSelect,
  onAction,
  emptyComponent,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const layoutGap = isMobileLargeDown ? 4 : 8;
  const isEmpty = !isLoading && events.length === 0;

  const isSelected = (event: AdminEventCardEvent) =>
    !!selectedIds?.has(event.id);
  const isPending = (event: AdminEventCardEvent) =>
    !!pendingIds?.has(event.id);

  if (viewMode === "list") {
    return (
      <BaseList<AdminEventCardEvent>
        items={events}
        renderItem={(event) => (
          <AdminEventListCard
            key={event.id}
            event={event}
            mode={mode}
            selectionMode={selectionMode}
            isSelected={isSelected(event)}
            isPending={isPending(event)}
            onToggleSelect={onToggleSelect}
            onAction={onAction}
          />
        )}
        gap={layoutGap}
        initialLoading={isLoading}
        initialLoadingComponent={
          <SkeletonCardList cardHeight="88px" />
        }
        isEmpty={isEmpty}
        emptyComponent={emptyComponent}
        usePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        containerClassName={styles.viewContainer}
      />
    );
  }

  return (
    <BaseGrid<AdminEventCardEvent>
      items={events}
      renderCard={(event) => (
        <AdminEventGridCard
          key={event.id}
          event={event}
          mode={mode}
          selectionMode={selectionMode}
          isSelected={isSelected(event)}
          isPending={isPending(event)}
          onToggleSelect={onToggleSelect}
          onAction={onAction}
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
        />
      }
      isEmpty={isEmpty}
      emptyComponent={emptyComponent}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      wrapperClassName={styles.viewContainer}
    />
  );
};

export default AdminEventsViewRenderer;
