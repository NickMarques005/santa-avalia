// shared/components/badge/EventStatusBadge.tsx
import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./EventStatusBadge.module.scss";

export type EventStatus = "upcoming" | "in_progress" | "completed" | "cancelled" | "draft";

export interface EventStatusBadgeProps {
  status?: EventStatus;
  isPublished?: boolean;
  className?: string;
  showPublishState?: boolean;
}

interface StatusConfig {
  label: string;
  icon: string;
  variant: string;
  color: string;
}

const StatusMap: Record<EventStatus, StatusConfig> = {
  upcoming: {
    label: "Pendente",
    icon: "FaCalendarDay",
    variant: "upcoming",
    color: "#c31432",
  },
  in_progress: {
    label: "Em Andamento",
    icon: "FaPlay",
    variant: "inProgress",
    color: "#d97706",
  },
  completed: {
    label: "Concluído",
    icon: "MdCheckCircle",
    variant: "completed",
    color: "#16a34a",
  },
  cancelled: {
    label: "Cancelado",
    icon: "TbCancel",
    variant: "cancelled",
    color: "#7f1d1d",
  },
  draft: {
    label: "Em desenvolvimento",
    icon: "TbEdit",
    variant: "draft",
    color: "#64748b",
  },
};

const EventStatusBadge: React.FC<EventStatusBadgeProps> = ({
  status = "draft",
  isPublished = false,
  className,
  showPublishState = true,
}) => {
  const info = StatusMap[status] ?? StatusMap.draft;

  return (
    <div
      className={clsx(styles.badge, styles[info.variant], className)}
      role="status"
      aria-label={`Estado do evento: ${info.label}`}
    >
      <div className={styles.iconContainer}>
        <BaseIcon name={info.icon} size={18} color={info.color} />
      </div>

      <div className={styles.content}>
        <div className={styles.statusLabel}>{info.label}</div>
        {showPublishState && (
          <div className={styles.publishState}>
            {isPublished ? "Publicado" : "Não publicado"}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventStatusBadge;