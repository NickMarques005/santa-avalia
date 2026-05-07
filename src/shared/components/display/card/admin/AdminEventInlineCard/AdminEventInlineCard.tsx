import React from "react";
import { LuCalendarDays, LuLayers, LuUsers } from "react-icons/lu";
import { MdMoreVert } from "react-icons/md";
import { EVENT_STATUS_CONFIG } from "@/shared/constants/component/event-status.map.labels";
import styles from "./AdminEventInlineCard.module.scss";
import { AdminEventItem } from "@/shared/types/features/event/event.item.types";

interface AdminEventInlineCardProps {
  event: AdminEventItem;
  onForceAction?: (eventId: string, action: string) => void;
}

const AdminEventInlineCard: React.FC<AdminEventInlineCardProps> = ({
  event,
  onForceAction,
}) => {
  const statusCfg =
    EVENT_STATUS_CONFIG[event.status] ?? EVENT_STATUS_CONFIG.draft;

  return (
    <div className={styles.card}>
      <div className={styles.avatar}>
        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.name}
            className={styles.avatarImg}
          />
        ) : (
          <div className={styles.avatarFallback}>
            <LuCalendarDays size={15} />
          </div>
        )}
      </div>

      <div className={styles.info}>
        <div className={styles.nameRow}>
          <span className={styles.name}>{event.name}</span>
          <span
            className={styles.statusBadge}
            style={{
              color: statusCfg.color,
              background: statusCfg.bg,
              borderColor: statusCfg.border,
            }}
          >
            <span
              className={styles.statusDot}
              style={{ background: statusCfg.dot }}
            />
            {statusCfg.label}
          </span>
        </div>

        <div className={styles.stats}>
          {event.projectCount !== undefined && (
            <span className={styles.statItem}>
              <LuLayers size={11} />
              {event.projectCount} projetos
            </span>
          )}
          {event.memberCount !== undefined && (
            <span className={styles.statItem}>
              <LuUsers size={11} />
              {event.memberCount} membros
            </span>
          )}
        </div>
      </div>

      {onForceAction && (
        <button
          className={styles.menuBtn}
          aria-label={`Ações para ${event.name}`}
          onClick={() => onForceAction(event.id, "close")}
        >
          <MdMoreVert size={16} />
        </button>
      )}
    </div>
  );
};

export default AdminEventInlineCard;
