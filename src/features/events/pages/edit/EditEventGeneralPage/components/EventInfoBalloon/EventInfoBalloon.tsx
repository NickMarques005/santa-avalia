import React from "react";
import styles from "./EventInfoBalloon.module.scss";
import { EventInfoBalloonProps } from "./types";
import {
  formatFullDateTime,
  formatHourFromISOString,
} from "@/shared/utils/date/formatDate";
import CustomBalloon from "@/shared/components/overlay/balloon/CustomBalloon";
import {
  FaCalendarDays,
  FaCircleInfo,
  FaClock,
  FaLocationDot,
} from "react-icons/fa6";

const EventInfoBalloon: React.FC<EventInfoBalloonProps> = ({
  event,
  variant = "dark",
  placement = "bottom-start",
}) => {
  const getFirstEventTime = (): string | null => {
    if (!event.period?.slots || event.period.slots.length === 0) return null;
    const firstSlot = event.period.slots[0];
    if (!firstSlot.startTime) return null;
    const dateBase =
      event.period.startDate || new Date().toISOString().split("T")[0];
    const isoString = `${dateBase}T${firstSlot.startTime}:00`;
    return formatHourFromISOString(isoString);
  };
  const getLocation = () => {
    if (!event.location?.name) return "Local não definido";
    return event.location.name;
  };
  const firstEventTime = getFirstEventTime();
  const triggerButton = (
    <div className={styles.triggerButton}>
      <FaCircleInfo size={20} color="rgba(255, 255, 255, 0.9)" />
    </div>
  );
  return (
    <CustomBalloon
      triggerButton={triggerButton}
      variant={variant}
      placement={placement}
      maxWidth={320}
      ariaLabel="Informações do evento"
      balloonClassName={styles.balloonContent}
    >
      <div className={styles.infoContainer}>
        <div className={styles.infoRow}>
          <div className={styles.iconWrapper}>
            <FaCalendarDays size={16} color="currentColor" />
          </div>
          <div className={styles.infoText}>
            <span className={styles.label}>Data</span>
            <span className={styles.value}>
              {event.period?.startDate
                ? formatFullDateTime(event.period.startDate)
                : "Data não definida"}
            </span>
          </div>
        </div>

        <div className={styles.infoRow}>
          <div className={styles.iconWrapper}>
            <FaClock size={16} color="currentColor" />
          </div>
          <div className={styles.infoText}>
            <span className={styles.label}>Horário</span>
            <span className={styles.value}>
              {firstEventTime || "Horário não configurado"}
            </span>
          </div>
        </div>

        <div className={styles.infoRow}>
          <div className={styles.iconWrapper}>
            <FaLocationDot size={16} color="currentColor" />
          </div>
          <div className={styles.infoText}>
            <span className={styles.label}>Local</span>
            <span className={styles.value}>{getLocation()}</span>
          </div>
        </div>
      </div>
    </CustomBalloon>
  );
};

export default EventInfoBalloon;
