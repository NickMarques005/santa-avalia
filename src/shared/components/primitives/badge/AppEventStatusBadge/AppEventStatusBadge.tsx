import clsx from "clsx";
import { LuRadio } from "react-icons/lu";
import { EventStatus } from "@/features/events/types/event.structure.types";
import styles from "./AppEventStatusBadge.module.scss";
import {
  APP_EVENT_STATUS_BADGE_CONFIG,
  ARCHIVED_APP_EVENT_STATUS_BADGE_CONFIG,
} from "@/shared/constants/component/event-status.map.labels.ts";

interface AppEventStatusBadgeProps {
  status: EventStatus;
  isArchived?: boolean;
  className?: string;
}

const AppEventStatusBadge = ({ status, isArchived, className }: AppEventStatusBadgeProps) => {
  const config = isArchived
    ? ARCHIVED_APP_EVENT_STATUS_BADGE_CONFIG
    : APP_EVENT_STATUS_BADGE_CONFIG[status];
  if (!config) return null;

  return (
    <span
      className={clsx(styles.badge, config.emphasis && styles.emphasis, className)}
      style={{ background: config.bg, color: config.text }}
    >
      {config.emphasis && <LuRadio className={styles.icon} aria-hidden />}
      {config.label}
    </span>
  );
};

export default AppEventStatusBadge;
