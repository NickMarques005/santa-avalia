import React from "react";
import { LuFilePlus, LuPencil, LuSend, LuPaperclip } from "react-icons/lu";
import {
  EventActivity,
  EventActivityKind,
} from "@/features/activities/types/activity.types";
import { getActivityIconInfo } from "@/features/activities/constants/activity.map.icons";
import ActivityMessage from "@/features/activities/components/ActivityMessage";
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
  // O avatar do item é de quem executou a ação (actor), não da entidade
  // (form/projeto raramente tem avatarUrl próprio).
  const avatarUrl = activity.actor?.avatarUrl;
  const hasAvatar = !!avatarUrl;
  // Nem todo EventActivityKind de escopo "form" tem ícone dedicado (ex:
  // form-detached-from-project) — cai pro ícone genérico da entidade.
  const ActionIcon =
    FORM_ACTIVITY_ICON[activity.kind] ?? getActivityIconInfo(activity.entity.type).icon;

  return (
    <div className={styles.item}>
      <div className={styles.avatarWrapper}>
        {hasAvatar ? (
          <>
            <img src={avatarUrl} alt="" className={styles.avatar} />
            <span className={styles.actionBadge}>
              <ActionIcon size={11} />
            </span>
          </>
        ) : (
          <div className={styles.avatarFallback}>
            <ActionIcon size={16} color="#727882" />
          </div>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.message}>
          <strong>{activity.actor?.name}</strong> <ActivityMessage message={activity.message} />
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
