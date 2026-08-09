import React from "react";
import { LuFilePlus, LuPencil, LuSend, LuPaperclip } from "react-icons/lu";
import {
  EventActivity,
  EventActivityKind,
} from "@/features/activities/types/activity.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./RecentFormActivityItem.module.scss";

interface RecentFormActivityItemProps {
  activity: EventActivity;
}

const FORM_ACTIVITY_ICON: Partial<
  Record<EventActivityKind, typeof LuFilePlus>
> = {
  "form-created": LuFilePlus,
  "form-updated": LuPencil,
  "form-submitted": LuSend,
  "form-attached-to-project": LuPaperclip,
};

const RecentFormActivityItem: React.FC<RecentFormActivityItemProps> = ({
  activity,
}) => {
  const hasAvatar = !!activity.actorAvatarUrl;
  const ActionIcon = FORM_ACTIVITY_ICON[activity.kind];

  return (
    <div className={styles.item}>
      <div className={styles.avatarWrapper}>
        {hasAvatar ? (
          <>
            <img
              src={activity.actorAvatarUrl}
              alt=""
              className={styles.avatar}
            />
            {ActionIcon && (
              <span className={styles.actionBadge}>
                <ActionIcon size={11} />
              </span>
            )}
          </>
        ) : (
          <div className={styles.avatarFallback}>
            {ActionIcon && <ActionIcon size={16} color="#727882" />}
          </div>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.message}>
          <strong>{activity.actorName}</strong> {activity.message}
          <span className={styles.entityLabel}> {activity.entity.label}</span>
        </span>

        <span className={styles.time}>
          {formatRelativeTimeFromNow(activity.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default RecentFormActivityItem;
