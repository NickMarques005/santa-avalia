import { useMemo, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import styles from "./BaseNotificationsContent.module.scss";
import NotificationFilters from "../NotificationFilters";
import NoNoticesFound from "../NoNotificationsFound";
import NotificationCard from "../NotificationCard";
import { BaseNotificationsContentProps } from "./types";
import BaseLink from "@/shared/components/toggle/link/BaseLink";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import NewNotificationBadge from "../NewNotificationBadge";
import IconToggleButton from "@/shared/components/toggle/button/IconToggleButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

export type NotificationFilterValue = "all" | "events" | "requests" | "forms" | "others";

const BaseNotificationsContent = ({ notifications, onClose }: BaseNotificationsContentProps) => {
  const [selectedFilter, setSelectedFilter] = useState<NotificationFilterValue>("all");
  const { isMobileDown, isTabletDown } = useResponsive();

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const type = notification.properties.type;
      if (selectedFilter === "all") return true;
      if (selectedFilter === "events") return type === "event";
      if (selectedFilter === "requests") return type === "solicitation";
      if (selectedFilter === "forms") return type === "form";
      if (selectedFilter === "others") return type === "update" || type === "chat";
      return false;
    });
  }, [selectedFilter, notifications]);

  const listRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: filteredNotifications.length,
    getScrollElement: () => listRef.current,
    estimateSize: () => 120,
    overscan: 0,
  });

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <div className={styles.titleContainer}>
            <h2 className={styles.title}>Minhas Notificações</h2>
            <NewNotificationBadge />
          </div>
          <div className={styles.actionsContainer}>
            <BaseLink
              size={isTabletDown ? "sm" : "md"}
              leftIcon={
                <BaseIcon
                  name="TbSettings2"
                  color={"#333"}
                  size={18}
                />
              }
              iconOnly={true}
              to={CompleteSettingsPaths.NOTIFICATIONS}
            />
            {
              isMobileDown &&
              <IconToggleButton
                icon="FaXmark"
                ariaLabel="Fechar painel de notificações"
                title="Fechar"
                onClick={() => onClose?.()}
                size={"sm"}
                iconSize={18}
                radius={"rounded"}
                hoverColor={"#333"}
                variant="default"
              />
            }
          </div>
        </div>
        <NotificationFilters selected={selectedFilter} onChange={setSelectedFilter} />
      </div>

      <div className={styles.content}>
        <div className={styles.notificationsContainer} ref={listRef}>
          {filteredNotifications.length === 0 ? (
            <NoNoticesFound />
          ) : (
            <div
              style={{
                height: virtualizer.getTotalSize(),
                position: "relative"
              }}
            >
              {virtualizer.getVirtualItems().map((virtualRow, index, array) => {
                const i = virtualRow.index;
                const notification = filteredNotifications[i];
                const isLast = i === array.length - 1;

                return (
                  <div
                    key={notification.id}
                    data-index={virtualRow.index}
                    ref={(el) => {
                      if (el) virtualizer.measureElement(el);
                    }}
                    style={{
                      position: "absolute",
                      top: 0,
                      transform: `translateY(${virtualRow.start}px)`,
                      width: "100%",
                      padding: "3px"
                    }}
                  >
                    <NotificationCard
                      notification={notification}
                      isLastItem={isLast}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BaseNotificationsContent;