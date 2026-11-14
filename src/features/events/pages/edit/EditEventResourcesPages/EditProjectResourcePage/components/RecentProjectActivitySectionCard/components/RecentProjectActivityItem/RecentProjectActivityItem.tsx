import React from "react";
import { EventActivity } from "@/features/activities/types/activity.types";
import MarkupText from "@shared/components/display/text/MarkupText";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./RecentProjectActivityItem.module.scss";
import { PROJECT_ACTIVITY_KIND_CONFIG } from "../../../../constants/projectActivity.constants";

interface RecentProjectActivityItemProps {
  activity: EventActivity;
}

const RecentProjectActivityItem: React.FC<RecentProjectActivityItemProps> = ({
  activity,
}) => {
  const config = PROJECT_ACTIVITY_KIND_CONFIG[activity.kind];
  const Icon = config?.icon;
  // O avatar do item é de quem executou a ação (actor), não da entidade
  // (o projeto raramente tem avatarUrl próprio).
  const avatarUrl = activity.actor?.avatarUrl;

  return (
    <div className={styles.item}>
      <div className={styles.avatarWrapper}>
        {avatarUrl ? (
          <img src={avatarUrl} alt="" className={styles.avatar} />
        ) : (
          <div className={styles.avatarFallback} />
        )}
        {Icon && (
          <span
            className={styles.actionBadge}
            style={{ backgroundColor: config.iconColor }}
          >
            <Icon size={12} />
          </span>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.message}>
          <MarkupText message={activity.message} />
        </span>

        <span className={styles.time}>
          {activity.actor?.name && <>{activity.actor.name} · </>}
          {formatRelativeTimeFromNow(activity.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default RecentProjectActivityItem;