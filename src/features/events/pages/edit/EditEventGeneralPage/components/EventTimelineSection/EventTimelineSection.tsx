// components/EventTimelineSection/EventTimelineSection.tsx

import React from "react";
import clsx from "clsx";
import { FaCheck } from "react-icons/fa6";
import styles from "./EventTimelineSection.module.scss";
import { EventTimelineSectionProps } from "./types";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";

const formatDate = (iso?: string | null): string => {
  if (!iso) return "—";
  const [year, month, day] = iso.split("T")[0].split("-");
  return `${day}/${month}/${year}`;
};

const EventTimelineSection: React.FC<EventTimelineSectionProps> = ({
  steps,
}) => {
  return (
    <PageSectionCard
      title="Timeline do Evento"
    >
      <div className={styles.timeline}>
        {steps.map((step, i) => (
          <React.Fragment key={step.key}>
            <div className={styles.step}>
              <div
                className={clsx(
                  styles.circle,
                  step.status === "completed" && styles.circleCompleted,
                  step.status === "current" && styles.circleCurrent,
                  step.status === "pending" && styles.circlePending,
                )}
              >
                {step.status === "completed" && (
                  <FaCheck size={9} color="#fff" />
                )}
                {step.status === "current" && (
                  <div className={styles.currentDot} />
                )}
              </div>

              <span
                className={clsx(
                  styles.stepLabel,
                  step.status === "completed" && styles.labelCompleted,
                  step.status === "current" && styles.labelCurrent,
                )}
              >
                {step.label}
              </span>

              <span className={styles.stepDate}>{formatDate(step.date)}</span>
            </div>

            {i < steps.length - 1 && (
              <div
                className={clsx(
                  styles.connector,
                  step.status === "completed"
                    ? styles.connectorDone
                    : styles.connectorPending,
                )}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </PageSectionCard>
  );
};

export default EventTimelineSection;
