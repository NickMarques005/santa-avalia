import { useCallback } from "react";
import styles from "./BaseNotificationsContent.module.scss";
import NotificationFilters from "../NotificationFilters";
import NoNotificationsFound from "../NoNotificationsFound";
import NotificationCard from "../NotificationCard";
import { BaseNotificationsContentProps } from "./types";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import CounterBadge from "@/shared/components/primitives/badge/CounterBadge";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup/PillFilterGroup";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useNotificationAutoRead } from "@/features/notifications/hooks/useNotificationAutoRead";
import { useNotificationCardActions } from "@/features/notifications/hooks/useNotificationCardActions";
import { TbSettings2 } from "react-icons/tb";
import { LuCheckCheck, LuX } from "react-icons/lu";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import { NotificationData } from "@/features/notifications/types/notification.types";
import { notificationReadOptions } from "@/features/notifications/constants/NotificationFilter.options";
import { SkeletonAvatarRow } from "@/shared/components/feedback/skeleton";
import RefreshButton from "@/shared/components/controls/toggle/button/RefreshButton";

const LIST_HEIGHT = 580;
// Mesma silhueta do NotificationCard: avatar 44 + título + 2 linhas de mensagem.
const SKELETON_LINES = [
  { width: "55%", height: 15 },
  { width: "94%", height: 13 },
  { width: "70%", height: 13 },
];

const BaseNotificationsContent = ({
  onClose,
  title = "Minhas Notificações",
  showCategoryFilter = true,
  showCloseButton = false,
  notifications,
  isLoading,
  isFetching,
  isLoadingMore,
  hasNextPage,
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
}: BaseNotificationsContentProps) => {
  const { isMobileDown } = useResponsive();

  const { handleVisibleItemsChange } = useNotificationAutoRead({
    notifications,
    onMarkBatchAsRead,
  });

  const { getCardActionProps } = useNotificationCardActions({ onMarkAsRead });

  const renderNotification = useCallback(
    (notification: NotificationData, index: number) => (
      <NotificationCard
        notification={notification}
        isLastItem={index === notifications.length - 1}
        onMarkAsRead={onMarkAsRead}
        onNavigate={onClose}
        {...getCardActionProps(notification)}
      />
    ),
    [notifications.length, onMarkAsRead, onClose, getCardActionProps],
  );

  const readOptionsWithCount = notificationReadOptions.map((opt) =>
    opt.value === "unread" && unreadCount > 0
      ? { ...opt, count: unreadCount }
      : opt,
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <div className={styles.titleFilterContainer}>
            <div className={styles.titleContainer}>
              <h2 className={styles.title}>{title}</h2>
              {unreadCount > 0 && <CounterBadge count={unreadCount} />}
            </div>

            <div className={styles.readFilterInline}>
              <PillFilterGroup
                options={readOptionsWithCount}
                selected={readFilter}
                onChange={onReadFilterChange}
                toggleValue="all"
                variant="default"
                size="sm"
                showCount
                hasSlider={false}
              />
            </div>
          </div>

          <div className={styles.actionsContainer}>
            <RefreshButton
              onClick={onRefetch}
              isLoading={isFetching}
              size="md"
              iconSize={18}
            />
            <IconToggleButton
              icon={LuCheckCheck}
              ariaLabel="Marcar todas como lidas"
              title="Marcar todas como lidas"
              onClick={onMarkAllAsRead}
              disabled={unreadCount === 0 || isMarkingAllAsRead}
              size="md"
              iconSize={18}
              variant="ghost"
            />
            <ButtonLink
              size="md"
              leftIcon={TbSettings2}
              scheme="neutral"
              variant="ghost"
              iconOnly
              to={CompleteSettingsPaths.NOTIFICATIONS}
            />
            {(showCloseButton || isMobileDown) && (
              <IconToggleButton
                icon={LuX}
                ariaLabel="Fechar painel de notificações"
                title="Fechar"
                onClick={() => onClose?.()}
                size="md"
                iconSize={18}
                variant="ghost"
              />
            )}
          </div>
        </div>

        {showCategoryFilter && (
          <NotificationFilters
            selected={categoryFilter}
            onChange={onCategoryFilterChange}
          />
        )}
      </div>

      <div className={styles.content}>
        <VirtualizedList
          items={notifications}
          renderItem={renderNotification}
          height={LIST_HEIGHT}
          overscan={3}
          gap={0}
          hasMore={hasNextPage}
          isLoadingMore={isLoadingMore}
          onLoadMore={onLoadMore}
          autoLoadLimit={2}
          initialLoading={isLoading}
          initialLoadingComponent={
            <div aria-hidden>
              {Array.from({ length: 7 }, (_, i) => (
                <SkeletonAvatarRow
                  key={i}
                  lines={SKELETON_LINES}
                  className={styles.skeletonRow}
                />
              ))}
            </div>
          }
          paginatedLoadingComponent={
            <BaseLoader size={16} color="currentColor" />
          }
          emptyComponent={<NoNotificationsFound />}
          isEmpty={!isLoading && notifications.length === 0}
          className={styles.notificationsContainer}
          onVisibleItemsChange={handleVisibleItemsChange}
          visibilityRootMargin={32}
        />
      </div>
    </div>
  );
};

export default BaseNotificationsContent;
