import React from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { LuChevronRight } from "react-icons/lu";
import styles from "./ChecklistPhaseCard.module.scss";
import { ChecklistPhaseCardProps } from "./types";
import ChecklistTaskItem from "../ChecklistTaskItem";
import { PHASE_LABELS } from "@/features/events/constants/eventMainTasks.constants";
import { PHASE_ICONS } from "../../constants/phaseIcons.constants";

const ChecklistPhaseCard: React.FC<ChecklistPhaseCardProps> = ({
  summary,
  to,
}) => {
  const { phase, status, doneCount, totalCount, tasks } = summary;
  const Icon = PHASE_ICONS[phase];
  const percent = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  return (
    <Link
      to={to}
      className={clsx(styles.card, styles[`status-${status}`])}
      aria-label={`${PHASE_LABELS[phase]}: ${doneCount} de ${totalCount} tarefas concluídas`}
    >
      <div className={styles.header}>
        <span className={styles.iconTile} aria-hidden="true">
          <Icon size={22} />
        </span>
        <span className={styles.heading}>
          <span className={styles.name}>{PHASE_LABELS[phase]}</span>
          <span className={styles.count}>
            {doneCount}/{totalCount}
          </span>
        </span>
        <LuChevronRight className={styles.chevron} size={18} aria-hidden="true" />
      </div>

      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>

      <ul className={styles.tasks}>
        {tasks.map((task) => (
          <ChecklistTaskItem key={task.key} label={task.label} done={task.done} />
        ))}
      </ul>
    </Link>
  );
};

export default ChecklistPhaseCard;
