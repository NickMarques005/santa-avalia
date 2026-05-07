import React from "react";
import { LuBell } from "react-icons/lu";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import styles from "./NotificationSection.module.scss";
import { NotificationSectionProps } from "./types";
import NotificationCard from "./components";

const NotificationSection: React.FC<NotificationSectionProps> = ({
  notifications,
}) => {
  const unread = notifications.filter((n) => n.new).length;

  return (
    <HomeCardSection
      header={{
        title: "Notificações",
        actionSlot:
          unread > 0 ? (
            <span className={styles.badge}>{unread} novas</span>
          ) : undefined,
      }}
      className={styles.card}
    >
      {notifications.length === 0 ? (
        <div className={styles.empty}>
          <LuBell size={28} strokeWidth={1.5} color="#d1d5db" />
          <span>Nenhuma notificação</span>
        </div>
      ) : (
        <div className={styles.list}>
          {notifications.map((n) => (
            <NotificationCard key={n.id} notification={n} />
          ))}
        </div>
      )}
    </HomeCardSection>
  );
};

export default NotificationSection;
