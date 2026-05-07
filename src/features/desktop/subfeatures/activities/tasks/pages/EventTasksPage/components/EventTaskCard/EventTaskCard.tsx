import React from "react";
import styles from "./EventTaskCard.module.scss";
import { EventTaskCardProps } from "./types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import StatusPill from "../../../../components/common/StatusPill";
import { FaCheck, FaClock, FaEllipsisVertical } from "react-icons/fa6";

const paletteFor = (id: string) => {
  const n = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const idx = n % 3;
  return idx === 0 ? "red" : idx === 1 ? "violet" : "blue";
};

const EventTaskCard: React.FC<EventTaskCardProps> = ({ task, onOpenMenu }) => {
  const isDone = task.status === "done" || task.completed === true;
  const palette = paletteFor(task.id);

  const dueText = task.dueDate
    ? `Vence ${formatRelativeTimeFromNow(task.dueDate)}`
    : "Sem prazo";

  return (
    <li
      className={`${styles.card} ${isDone ? styles[`done_${palette}`] : ""}`}
      aria-roledescription="event-task"
    >
      <div className={styles.checkWrap} aria-hidden>
        {isDone ? (
          <div className={styles.checkIconDone}>
            <FaCheck size={16} color="#fff" />
          </div>
        ) : (
          <div className={styles.checkIconPending}>
            <FaClock size={16} color="#8b95a6" />
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.rowTop}>
          <div className={styles.title}>{task.title}</div>
          <div className={styles.rightTop}>
            <div className={styles.related}>
              {task.related?.label ?? task.related?.type ?? "Evento"}
            </div>
            <button
              className={styles.menuBtn}
              title="Ações"
              onClick={() => onOpenMenu && onOpenMenu(task.id)}
              type="button"
              aria-label="Abrir ações"
            >
              <FaEllipsisVertical size={14} color="currentColor" />
            </button>
          </div>
        </div>

        <div className={styles.desc}>{task.description ?? "—"}</div>

        <div className={styles.rowBottom}>
          <div className={styles.meta}>
            <span className={styles.due}>{dueText}</span>
            <span className={styles.dot}>•</span>
            <span className={styles.tags}>
              {task.tags?.slice(0, 2).map((t) => (
                <span key={t} className={styles.tag}>
                  {t}
                </span>
              ))}
            </span>
          </div>

          <div className={styles.statusWrap}>
            <StatusPill status={task.status} />
          </div>
        </div>
      </div>
    </li>
  );
};

export default EventTaskCard;
