import React from "react";
import clsx from "clsx";
import styles from "./EventStatusIndicator.module.scss";
import type { EventStatusIndicatorProps } from "./types";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";

const EventStatusIndicator: React.FC<EventStatusIndicatorProps> = ({ status, className }) => {
  const { label, tone, icon: Icon } = getEventStatusDisplay(status);

  return (
    <span className={clsx(styles.indicator, styles[`tone-${tone}`], className)}>
      <span className={styles.icon} aria-hidden="true">
        <Icon size={14} />
      </span>
      {label}
    </span>
  );
};

export default EventStatusIndicator;
