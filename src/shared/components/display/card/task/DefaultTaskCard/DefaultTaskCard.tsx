import React from "react";
import styles from "./DefaultTaskCard.module.scss";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { DefaultTaskCardProps } from "./types";
import {
  FaCheck,
  FaClock,
  FaEllipsisVertical,
  FaBan,
  FaCircleCheck,
  FaRegCircle,
  FaSpinner,
} from "react-icons/fa6";
import { IconType } from "react-icons";
import { FaTimesCircle } from "react-icons/fa";

const priorityConfig = {
  low: {
    color: "#22c55e",
    label: "Baixa",
    bgColor: "rgba(34, 197, 94, 0.1)",
  },
  medium: {
    color: "#f59e0b",
    label: "Média",
    bgColor: "rgba(245, 158, 11, 0.1)",
  },
  high: {
    color: "#ef4444",
    label: "Alta",
    bgColor: "rgba(239, 68, 68, 0.1)",
  },
  critical: {
    color: "#dc2626",
    label: "Crítica",
    bgColor: "rgba(220, 38, 38, 0.1)",
  },
};

const statusConfig: Record<string, { icon: IconType; color: string; label: string }> = {
  todo: {
    icon: FaRegCircle,
    color: "#9ca3af",
    label: "A fazer",
  },
  in_progress: {
    icon: FaSpinner,
    color: "#3b82f6",
    label: "Em progresso",
  },
  blocked: {
    icon: FaBan,
    color: "#ef4444",
    label: "Bloqueada",
  },
  done: {
    icon: FaCircleCheck,
    color: "#22c55e",
    label: "Concluída",
  },
  cancelled: {
    icon: FaTimesCircle,
    color: "#6b7280",
    label: "Cancelada",
  },
};

const paletteFor = (id: string) => {
  const n = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const idx = n % 3;
  return idx === 0 ? "red" : idx === 1 ? "violet" : "blue";
};

const DefaultTaskCard: React.FC<DefaultTaskCardProps> = ({
  task,
  variant = "grid",
  onClick,
  onMenuClick,
}) => {
  const isDone = task.status === "done" || task.completed === true;
  const palette = paletteFor(task.id);
  const priority = priorityConfig[task.priority || "medium"];
  const status = statusConfig[task.status] || statusConfig.todo;
  const timeAgo = task.createdAt
    ? formatDistanceToNow(new Date(task.createdAt), {
        locale: ptBR,
        addSuffix: true,
      })
    : "";
  const dueText = task.dueDate
    ? formatDistanceToNow(new Date(task.dueDate), {
        locale: ptBR,
        addSuffix: true,
      })
    : "Sem prazo";
  const handleCardClick = () => {
    if (onClick) onClick(task);
  };
  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onMenuClick) onMenuClick(task.id);
  };
  if (variant === "list") {
    return (
      <div
        className={`${styles.cardList} ${isDone ? styles[`done_${palette}`] : ""}`}
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
      >
        <div className={styles.checkWrap}>
          {isDone ? (
            <div className={styles.checkIconDone}>
              <div className={styles.checkIconInner}>
                <FaCheck size={18} color="#fff" />
              </div>
            </div>
          ) : (
            <div
              className={styles.checkIconPending}
              style={{
                borderColor: `${status.color}40`,
              }}
            >
              {status.icon && <status.icon size={16} color={status.color} />}
            </div>
          )}
        </div>

        <div className={styles.bodyList}>
          <div className={styles.rowTop}>
            <div className={styles.titleContainer}>
              <div className={styles.title}>{task.title}</div>
              <span
                className={styles.priorityBadge}
                style={{
                  background: priority.bgColor,
                  color: priority.color,
                  borderColor: `${priority.color}30`,
                }}
              >
                {priority.label}
              </span>
            </div>

            <div className={styles.rightTop}>
              {onMenuClick && (
                <button
                  className={styles.menuBtn}
                  title="Ações"
                  onClick={handleMenuClick}
                  type="button"
                  aria-label="Abrir ações"
                >
                  <FaEllipsisVertical size={16} color="currentColor" />
                </button>
              )}
            </div>
          </div>

          {task.description && (
            <div className={styles.desc}>{task.description}</div>
          )}

          <div className={styles.rowBottom}>
            <div className={styles.meta}>
              <span className={styles.due}>
                <FaClock size={12} color="#6b7280" />
                {dueText}
              </span>
              {task.tags && task.tags.length > 0 && (
                <>
                  <span className={styles.dot}>•</span>
                  <div className={styles.tags}>
                    {task.tags.slice(0, 2).map((t) => (
                      <span key={t} className={styles.tag}>
                        {t}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div
              className={styles.statusPill}
              style={{
                background: `${status.color}15`,
                color: status.color,
              }}
            >
              {status.label}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${styles.cardGrid} ${isDone ? styles[`done_${palette}`] : ""}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
    >
      {isDone ? (
        <div className={styles.checkIconDone}>
          <div className={styles.checkIconInner}>
            <FaCheck size={18} color="#fff" />
          </div>
        </div>
      ) : (
        <div
          className={styles.checkIconPending}
          style={{
            borderColor: `${status.color}40`,
          }}
        >
          {status.icon && <status.icon size={16} color={status.color} />}
        </div>
      )}

      <div className={styles.taskContent}>
        <div className={styles.taskHeader}>
          <h5 className={styles.taskTitle}>{task.title}</h5>
          <span
            className={styles.priorityBadge}
            style={{
              background: priority.bgColor,
              color: priority.color,
              borderColor: `${priority.color}30`,
            }}
          >
            {priority.label}
          </span>
        </div>

        {task.description && (
          <p className={styles.taskDescription}>{task.description}</p>
        )}

        <div className={styles.taskMeta}>
          {task.dueDate && (
            <span className={styles.taskDueDate}>
              <FaClock size={12} color="#6b7280" />
              {new Date(task.dueDate).toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "short",
              })}
            </span>
          )}
          <span className={styles.taskTime}>{timeAgo}</span>
        </div>

        {task.tags && task.tags.length > 0 && (
          <div className={styles.taskTags}>
            {task.tags.slice(0, 2).map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {onMenuClick && (
        <button
          className={styles.menuBtnGrid}
          onClick={handleMenuClick}
          type="button"
          aria-label="Abrir ações"
        >
          <FaEllipsisVertical size={18} color="currentColor" />
        </button>
      )}
    </div>
  );
};

export default DefaultTaskCard;
