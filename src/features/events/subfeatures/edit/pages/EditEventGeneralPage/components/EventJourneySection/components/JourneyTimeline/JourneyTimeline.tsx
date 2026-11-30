import React from "react";
import styles from "./JourneyTimeline.module.scss";
import { JourneyTimelineProps } from "./types";
import JourneyTimelineStep from "../JourneyTimelineStep";
import JourneyCountdownChip from "../JourneyCountdownChip";

const JourneyTimeline: React.FC<JourneyTimelineProps> = ({ steps, event }) => (
  <div className={styles.timeline}>
    <div className={styles.stepsContainer}>
      <ol className={styles.steps}>
        {steps.map((step) => (
          <JourneyTimelineStep key={step.key} step={step} />
        ))}
      </ol>
    </div>

    <JourneyCountdownChip event={event} />
  </div>
);

export default JourneyTimeline;
