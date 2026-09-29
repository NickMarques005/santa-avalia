import React from "react";
import clsx from "clsx";
import type { OccurrenceTemporalState } from "@/features/events/types/event.live.evaluation.types";
import { TEMPORAL_STATE_META } from "../../../../constants/temporalState.constants";
import styles from "./SessionStateIndicator.module.scss";

interface SessionStateIndicatorProps {
  state: OccurrenceTemporalState;
}

const SessionStateIndicator: React.FC<SessionStateIndicatorProps> = ({
  state,
}) => {
  const meta = TEMPORAL_STATE_META[state];
  const Icon = meta.icon;

  return (
    <span
      className={clsx(styles.indicator, styles[meta.className])}
      aria-hidden="true"
    >
      <Icon />
    </span>
  );
};

export default SessionStateIndicator;
