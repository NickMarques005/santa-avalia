import React from "react";
import clsx from "clsx";
import { LuClipboardCheck } from "react-icons/lu";
import styles from "./EventEvaluationProgress.module.scss";

interface EventEvaluationProgressProps {
  progress?: { completed: number; total: number } | null;
  size?: "sm" | "md";
  className?: string;
}

/** "X/Y avaliações concluídas" — some quando o evento ainda não tem avaliações. */
const EventEvaluationProgress: React.FC<EventEvaluationProgressProps> = ({ progress, size = "sm", className }) => {
  if (!progress || progress.total === 0) return null;
  const { completed, total } = progress;
  return (
    <div className={clsx(styles.progress, styles[size], className)}>
      <LuClipboardCheck size={13} aria-hidden />
      <span>
        {completed}/{total} {total === 1 ? "avaliação concluída" : "avaliações concluídas"}
      </span>
    </div>
  );
};

export default EventEvaluationProgress;
