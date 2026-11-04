import { IconType } from "react-icons";
import styles from "./ActivityEntityItem.module.scss";
import type { Activity } from "@/features/activities/types/activity.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import ActivityMessage from "@/features/activities/components/ActivityMessage";

interface ActivityKindConfig {
  icon: IconType;
  iconColor: string;
}

interface ActivityEntityItemProps<TKind extends string> {
  activity: Activity & { kind: TKind };
  kindConfig: Record<TKind, ActivityKindConfig>;
}

function ActivityEntityItem<TKind extends string>({
  activity,
  kindConfig,
}: ActivityEntityItemProps<TKind>) {
  const config = kindConfig[activity.kind];
  const Icon = config?.icon;
  const hasAvatar = Boolean(activity.entity?.avatarUrl);

  return (
    <div className={styles.item}>
      <div className={styles.iconWrapper}>
        {hasAvatar ? (
          <>
            <img
              src={activity.entity?.avatarUrl}
              alt=""
              className={styles.avatar}
            />
            {Icon && (
              <span
                className={styles.actionBadge}
                style={{ backgroundColor: config.iconColor }}
              >
                <Icon size={10} />
              </span>
            )}
          </>
        ) : (
          <div
            className={styles.iconOnly}
            style={{
              backgroundColor: `${config?.iconColor}1A`,
              color: config?.iconColor,
            }}
          >
            {Icon && <Icon size={16} />}
          </div>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.message}>
          {activity.actor && <strong>{activity.actor.name} </strong>}
          <ActivityMessage message={activity.message} />
        </span>
        <span className={styles.time}>
          {formatRelativeTimeFromNow(activity.createdAt)}
        </span>
      </div>
    </div>
  );
}

export default ActivityEntityItem;
