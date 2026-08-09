import React from "react";
import styles from "./ActivityTimelineItem.module.scss";
import type { Activity, ActivitySeverity } from "@/features/activities/types/activity.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";

const SEVERITY_DOT_COLOR: Record<ActivitySeverity, string> = {
  info: "#378ADD",
  warning: "#D97706",
  critical: "#C81E2C",
};

interface ActivityTimelineItemProps {
  activity: Activity;
}

const ActivityTimelineItem: React.FC<ActivityTimelineItemProps> = ({ activity }) => {
  return (
    <div className={styles.item}>
      <div
        className={styles.dot}
        style={{ background: SEVERITY_DOT_COLOR[activity.severity] }}
      />
      <div className={styles.content}>
        <p className={styles.text}>
          {activity.actor && <strong>{activity.actor.name} </strong>}
          {activity.message}
        </p>
        <span className={styles.time}>
          {formatRelativeTimeFromNow(activity.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default ActivityTimelineItem;