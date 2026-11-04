import React from "react";
import { LuCalendarDays, LuClock, LuMapPin } from "react-icons/lu";
import styles from "./BannerInfoPills.module.scss";
import { BannerInfoPillsProps } from "./types";
import EventInfoBalloon from "../EventInfoBalloon";
import {
  getEventDateLabel,
  getEventLocationLabel,
  getEventTimeLabel,
} from "../../helpers/eventBannerInfo";

// Data · horário · local. Em telas pequenas colapsa num gatilho único (balão com
// as mesmas informações) pra não consumir altura do banner.
const BannerInfoPills: React.FC<BannerInfoPillsProps> = ({
  event,
  compact = false,
}) => {
  if (compact) {
    return (
      <EventInfoBalloon event={event} variant="dark" placement="bottom-start" />
    );
  }

  const pills = [
    { key: "date", icon: LuCalendarDays, text: getEventDateLabel(event.period) },
    { key: "time", icon: LuClock, text: getEventTimeLabel(event.period) },
    { key: "location", icon: LuMapPin, text: getEventLocationLabel(event.location) },
  ];

  return (
    <ul className={styles.pills}>
      {pills.map(({ key, icon: Icon, text }) => (
        <li key={key} className={styles.pill}>
          <Icon size={15} className={styles.icon} aria-hidden="true" />
          <span className={styles.text} title={text}>
            {text}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default BannerInfoPills;
