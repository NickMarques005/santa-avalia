import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { EVENT_STATUS_CONFIG } from "@/shared/constants/component/event-status.map.labels";
import styles from "./BaseEventCard.module.scss";
import { BaseEventCardProps } from "./types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { LuMapPin, LuCalendar } from "react-icons/lu";
import clsx from "clsx";
const BaseEventCard: React.FC<BaseEventCardProps> = ({
  event,
  variant = "default",
  index = 0,
  onClick,
  className,
  to
}) => {
  const statusConfig = event.status ? EVENT_STATUS_CONFIG[event.status] : null;
  const isCompact = variant === "compact";
  return <motion.div initial={{
    opacity: 0,
    y: isCompact ? 0 : 16
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    delay: index * 0.05,
    type: "spring",
    stiffness: 260,
    damping: 24
  }} className={clsx(styles.motionWrapper, className)}>
      <Link to={to} onClick={() => onClick?.(event.id, event.slug)} className={clsx(styles.card, isCompact ? styles.compact : styles.default)} aria-label={`Abrir evento ${event.name}`}>
        {/* ── Seção de imagem ── */}
        <div className={styles.imageSection}>
          {event.imageUrl ? <img src={event.imageUrl} alt={event.name} className={styles.image} draggable={false} /> : <div className={styles.imagePlaceholder}>
              <div className={styles.iconWrapper}>
                <LuCalendar size={isCompact ? 20 : 28} color="currentColor" />
              </div>
            </div>}

          {statusConfig && <div className={styles.statusOverlay}>
              <span className={styles.statusBadge} style={{
            color: statusConfig.color,
            background: statusConfig.bg
          }}>
                {statusConfig.label}
              </span>
            </div>}
        </div>

        {/* ── Conteúdo ── */}
        <div className={styles.content}>
          <h3 className={styles.title} title={event.name}>
            {event.name}
          </h3>

          {!isCompact && event.shortDescription && <p className={styles.description}>{event.shortDescription}</p>}

          {(event.locationName || event.dateIso) && <div className={styles.meta}>
              {event.locationName && <span className={styles.metaItem}>
                  <LuMapPin size={14} />
                  {event.locationName}
                </span>}
              {event.dateIso && <span className={clsx(styles.metaItem, styles.timeText)}>
                  {formatRelativeTimeFromNow(event.dateIso)}
                </span>}
            </div>}
        </div>
      </Link>
    </motion.div>;
};
export default BaseEventCard;