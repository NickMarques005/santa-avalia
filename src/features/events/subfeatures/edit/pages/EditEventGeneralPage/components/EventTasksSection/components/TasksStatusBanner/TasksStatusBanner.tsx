import React from "react";
import clsx from "clsx";
import { LuCircleCheck, LuPartyPopper, LuTriangleAlert } from "react-icons/lu";
import styles from "./TasksStatusBanner.module.scss";
import { TasksStatusBannerProps } from "./types";

// Rodapé da seção: "em dia" quando nada venceu; aviso com a contagem de atrasadas
// quando há prazo vencido.
const TasksStatusBanner: React.FC<TasksStatusBannerProps> = ({ overdueCount }) => {
  const hasOverdue = overdueCount > 0;

  return (
    <div
      className={clsx(styles.banner, hasOverdue ? styles.warning : styles.success)}
      role="status"
    >
      {hasOverdue ? (
        <LuTriangleAlert className={styles.icon} size={20} aria-hidden="true" />
      ) : (
        <LuCircleCheck className={styles.icon} size={20} aria-hidden="true" />
      )}

      <div className={styles.text}>
        <span className={styles.title}>
          {hasOverdue
            ? `${overdueCount} ${overdueCount === 1 ? "tarefa atrasada" : "tarefas atrasadas"}`
            : "Todas as tarefas em dia!"}
        </span>
        <span className={styles.subtitle}>
          {hasOverdue ? "Priorize as que já passaram do prazo." : "Continue assim."}
        </span>
      </div>

      {!hasOverdue && (
        <LuPartyPopper className={styles.decoration} size={22} aria-hidden="true" />
      )}
    </div>
  );
};

export default TasksStatusBanner;
