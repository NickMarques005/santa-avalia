import React from "react";
import styles from "./EventInfoBalloon.module.scss";
import { EventInfoBalloonProps } from "./types";
import CustomBalloon from "@/shared/components/overlay/balloon/CustomBalloon";
import { LuCalendarDays, LuClock, LuInfo, LuMapPin } from "react-icons/lu";
import {
  getEventDateLabel,
  getEventLocationLabel,
  getEventTimeLabel,
} from "../../helpers/eventBannerInfo";

// Versão compacta (mobile) das pílulas de data/horário/local do banner: um
// gatilho de ícone que abre o balão com as mesmas três informações.
const EventInfoBalloon: React.FC<EventInfoBalloonProps> = ({
  event,
  variant = "dark",
  placement = "bottom-start",
}) => {
  const rows = [
    { key: "date", icon: LuCalendarDays, label: "Data", value: getEventDateLabel(event.period) },
    { key: "time", icon: LuClock, label: "Horário", value: getEventTimeLabel(event.period) },
    { key: "location", icon: LuMapPin, label: "Local", value: getEventLocationLabel(event.location) },
  ];

  const triggerButton = (
    <div className={styles.triggerButton}>
      <LuInfo size={18} color="rgba(255, 255, 255, 0.92)" />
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
        {rows.map(({ key, icon: Icon, label, value }) => (
          <div key={key} className={styles.infoRow}>
            <div className={styles.iconWrapper}>
              <Icon size={16} color="currentColor" />
            </div>
            <div className={styles.infoText}>
              <span className={styles.label}>{label}</span>
              <span className={styles.value}>{value}</span>
            </div>
          </div>
        ))}
      </div>
    </CustomBalloon>
  );
};

export default EventInfoBalloon;
