import React from "react";
import styles from "./UserNotificationsPopover.module.scss";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import { UserNotificationsPopoverProps } from "./types";
import BaseNotificationsContent from "../BaseNotificationsContent/BaseNotificationsContent";

const UserNotificationsPopover: React.FC<UserNotificationsPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  style,
  placement = "bottom-end",
  title,
  showCategoryFilter,
  showCloseButton,
  notifications,
  isLoading,
  isFetching,
  isLoadingMore,
  hasNextPage,
  isMarkingAsRead,
  isMarkingAllAsRead,
  unreadCount,
  onMarkAsRead,
  onMarkAllAsRead,
  onMarkBatchAsRead,
  onLoadMore,
  onRefetch,
  categoryFilter,
  readFilter,
  onCategoryFilterChange,
  onReadFilterChange,
}) => {
  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      className={styles.notificationPopoverContainer}
      maxWidth={488}
      maxHeight={800}
      style={style}
      overflowEnabled={false}
      placement={placement}
    >
      <BaseNotificationsContent
        onClose={onClose}
        title={title}
        showCategoryFilter={showCategoryFilter}
        showCloseButton={showCloseButton}
        notifications={notifications}
        isLoading={isLoading}
        isFetching={isFetching}
        isLoadingMore={isLoadingMore}
        hasNextPage={hasNextPage}
        isMarkingAsRead={isMarkingAsRead}
        isMarkingAllAsRead={isMarkingAllAsRead}
        unreadCount={unreadCount}
        onMarkAsRead={onMarkAsRead}
        onMarkAllAsRead={onMarkAllAsRead}
        onMarkBatchAsRead={onMarkBatchAsRead}
        onLoadMore={onLoadMore}
        onRefetch={onRefetch}
        categoryFilter={categoryFilter}
        readFilter={readFilter}
        onCategoryFilterChange={onCategoryFilterChange}
        onReadFilterChange={onReadFilterChange}
      />
    </BasePopover>
  );
};

export default UserNotificationsPopover;
