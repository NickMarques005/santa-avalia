import React from "react";
import clsx from "clsx";
import { formatLiveTimeRange } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import { splitSessionTitle } from "@/features/events/subfeatures/live/pages/CurrentEventLiveSessionsPage/helpers/splitSessionTitle.helper";
import { TEMPORAL_STATE_META } from "../../../../constants/temporalState.constants";
import SessionStateIndicator from "../SessionStateIndicator";
import styles from "./SiblingSessionCompactCard.module.scss";

interface SiblingSessionCompactCardProps {
  sibling: OccurrenceEvaluationGroup;
  onClick: () => void;
}

const SiblingSessionCompactCard: React.FC<SiblingSessionCompactCardProps> = ({
  sibling,
  onClick,
}) => {
  const meta = TEMPORAL_STATE_META[sibling.temporalState];
  const { main, sub } = splitSessionTitle(sibling.occurrence.meta?.title);

  return (
    <button type="button" className={styles.card} onClick={onClick}>
      <SessionStateIndicator state={sibling.temporalState} />

      <span className={styles.info}>
        <span className={styles.name}>
          {main}
          {sub ? ` — ${sub}` : ""}
        </span>
        <span className={styles.time}>
          {formatLiveTimeRange(
            sibling.occurrence.startsAt,
            sibling.occurrence.endsAt,
          )}
        </span>
      </span>

      <span className={clsx(styles.badge, styles[meta.className])}>
        {meta.label}
      </span>
    </button>
  );
};

export default SiblingSessionCompactCard;
