import React, { ReactNode } from "react";
import styles from "./StatusPill.module.scss";
import { StatusPillProps } from "./types";
import { FaBan, FaCheck, FaRegCircle, FaSpinner } from "react-icons/fa6";

const StatusPill: React.FC<StatusPillProps> = ({ status }) => {
  const map: Record<
    StatusPillProps["status"],
    {
      label: string;
      cls: string;
      icon: ReactNode;
    }
  > = {
    todo: {
      label: "A Fazer",
      cls: styles.statusTodo,
      icon: <FaRegCircle color="currentColor" />,
    },
    in_progress: {
      label: "Em andamento",
      cls: styles.statusInProgress,
      icon: <FaSpinner color="currentColor" />,
    },
    blocked: {
      label: "Bloqueada",
      cls: styles.statusBlocked,
      icon: <FaBan color="currentColor" />,
    },
    done: {
      label: "Concluída",
      cls: styles.statusDone,
      icon: <FaCheck color="currentColor" />,
    },
    cancelled: {
      label: "Cancelada",
      cls: styles.statusCancelled,
      icon: "FaTimes",
    },
  };

  const info = map[status] ?? map.todo;

  return (
    <div className={`${styles.statusPill} ${info.cls}`} title={info.label}>
      <span className={styles.iconPlaceholder} aria-hidden />
      <span className={styles.statusLabel}>{info.label}</span>
    </div>
  );
};

export default StatusPill;
