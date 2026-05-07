import React from "react";
import styles from "./DashboardEventTaskCard.module.scss";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { DashboardEventTaskCardProps } from "./types";
import { FaClock, FaBan, FaRegCircle, FaSpinner } from "react-icons/fa6";
import { IconType } from "react-icons";

const DashboardEventTaskCard: React.FC<DashboardEventTaskCardProps> = ({
  task,
}) => {
  const priorityConfig = {
    low: {
      color: "#22c55e",
      label: "Baixa",
    },
    medium: {
      color: "#f59e0b",
      label: "Média",
    },
    high: {
      color: "#ef4444",
      label: "Alta",
    },
    critical: {
      color: "#dc2626",
      label: "Crítica",
    },
  };

  const statusConfig: Record<string, { icon: IconType; color: string }> = {
    todo: {
      icon: FaRegCircle,
      color: "#9ca3af",
    },
    in_progress: {
      icon: FaSpinner,
      color: "#3b82f6",
    },
    blocked: {
      icon: FaBan,
      color: "#ef4444",
    },
  };

  const priority = priorityConfig[task.priority || "medium"];
  const status =
    statusConfig[task.status as keyof typeof statusConfig] || statusConfig.todo;
  const timeAgo = task.createdAt
    ? formatDistanceToNow(new Date(task.createdAt), {
        locale: ptBR,
        addSuffix: true,
      })
    : "";
  return (
    <div className={styles.card}>
      <div
        className={styles.taskIconContainer}
        style={{
          borderColor: `${status.color}40`,
        }}
      >
        {status.icon && <status.icon size={14} color={status.color} />}
      </div>

      <div className={styles.taskContent}>
        <div className={styles.taskHeader}>
          <h5 className={styles.taskTitle} aria-label={task.title}>
            {task.title}
          </h5>
          <span
            className={styles.priorityBadge}
            style={{
              background: `${priority.color}15`,
              color: priority.color,
              borderColor: `${priority.color}30`,
            }}
            aria-label={priority.label}
          >
            {priority.label}
          </span>
        </div>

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
      </div>
    </div>
  );
};

export default DashboardEventTaskCard;
