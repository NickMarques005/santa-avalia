import React from "react";
import styles from "./EventPendingTasksItem.module.scss";
import { LuCalendar } from "react-icons/lu";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { EventWithPendingTasks } from "@/features/tasks/types/event-pending-task.types";
import { getTaskPendingSeverityStyle } from "@/features/tasks/helpers/taskPendingSeverity.helpers";

interface EventPendingTasksItemProps {
  event: EventWithPendingTasks;
  onClick?: (event: EventWithPendingTasks) => void;
}

const EventPendingTasksItem: React.FC<EventPendingTasksItemProps> = ({ event, onClick }) => {
  const severityStyle = getTaskPendingSeverityStyle(event.severity);

  return (
    <div
      className={styles.item}
      onClick={() => onClick?.(event)}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className={styles.iconWrapper}>
        {event.avatarUrl ? (
          <img src={event.avatarUrl} alt="" className={styles.avatar} />
        ) : (
          <div className={styles.avatarFallback}>
            <LuCalendar size={16} />
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.topRow}>
          <span className={styles.name}>{event.name}</span>
          <CustomBadge
            label={String(event.pendingTasksCount)}
            color={severityStyle.color}
            bgColor={severityStyle.bgColor}
            size="sm"
          />
        </div>
        <span className={styles.subtitle}>
          {event.dateRangeLabel} • {event.projectCount} projetos
        </span>
      </div>
    </div>
  );
};

export default EventPendingTasksItem;