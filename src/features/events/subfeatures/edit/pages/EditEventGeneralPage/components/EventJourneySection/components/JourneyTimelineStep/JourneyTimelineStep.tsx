import React from "react";
import clsx from "clsx";
import { LuCalendarDays, LuCheck, LuFlag, LuGlobe } from "react-icons/lu";
import { IconType } from "react-icons";
import styles from "./JourneyTimelineStep.module.scss";
import { JourneyTimelineStepProps } from "./types";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import type {
  EventTimelineStepKey,
  EventTimelineStepStatus,
} from "@/features/events/types/event-task.types";

// Ícone do marcador quando o passo ainda não foi alcançado
const PENDING_ICON: Record<EventTimelineStepKey, IconType> = {
  created: LuCheck,
  published: LuGlobe,
  started: LuCalendarDays,
  ended: LuFlag,
};

const STATUS_LABEL: Partial<Record<EventTimelineStepStatus, string>> = {
  completed: "Concluído",
  current: "Atual",
};

const JourneyTimelineStep: React.FC<JourneyTimelineStepProps> = ({ step }) => {
  const PendingIcon = PENDING_ICON[step.key];
  const statusLabel = STATUS_LABEL[step.status];

  return (
    <li
      className={clsx(styles.step, styles[`status-${step.status}`])}
      aria-current={step.status === "current" ? "step" : undefined}
    >
      <span className={styles.marker} aria-hidden="true">
        {step.status === "completed" && <LuCheck size={18} strokeWidth={3} />}
        {step.status === "current" && <span className={styles.currentDot} />}
        {step.status === "pending" && <PendingIcon size={17} />}
      </span>

      <span className={styles.info}>
        <span className={styles.label}>{step.label}</span>
        <span className={styles.date}>
          {step.date ? formatDateBR(step.date) : "A definir"}
        </span>
        {statusLabel && <span className={styles.statusLabel}>{statusLabel}</span>}
      </span>
    </li>
  );
};

export default JourneyTimelineStep;
