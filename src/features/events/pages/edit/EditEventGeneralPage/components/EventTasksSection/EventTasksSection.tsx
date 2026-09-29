import React from "react";
import clsx from "clsx";
import { FaCalendarDays, FaCircleCheck } from "react-icons/fa6";
import SuccessStateFallback from "@/shared/components/feedback/success-state/SuccessStateFallback/SuccessStateFallback";
import styles from "./EventTasksSection.module.scss";
import { EventTasksSectionProps } from "./types";
import type { TaskPriority } from "@/features/tasks/types/task.types";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import pageStyles from "../../../EditEventPages.module.scss";

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: "BAIXA",
  medium: "MÉDIA",
  high: "ALTA",
  critical: "CRÍTICA",
};

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  low: styles.priorityLow,
  medium: styles.priorityMedium,
  high: styles.priorityHigh,
  critical: styles.priorityCritical,
};

/** Cor de fundo do avatar gerada deterministicamente a partir do nome */
const avatarColor = (name: string): string => {
  const palette = [
    "#7c3aed",
    "#db2777",
    "#0891b2",
    "#059669",
    "#d97706",
    "#dc2626",
    "#2563eb",
    "#065f46",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return palette[Math.abs(hash) % palette.length];
};

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

const formatDate = (iso: string): string => {
  const [year, month, day] = iso.split("T")[0].split("-");
  return `${day}/${month}/${year}`;
};

const EventTasksSection: React.FC<EventTasksSectionProps> = ({
  tasks,
  totalTasksCount,
  onViewAllTasks,
  maxItems = 4,
}) => {
  const pendingTasks = tasks
    .filter((t) => t.status !== "done" && t.status !== "cancelled")
    .slice(0, maxItems);

  const totalPending =
    totalTasksCount ??
    tasks.filter((t) => t.status !== "done" && t.status !== "cancelled").length;

  const headerRight = (
    <button
      className={styles.seeAllButton}
      onClick={() => onViewAllTasks?.()}
      type="button"
      aria-label="Ver todas as tarefas"
    >
      <span>Ver todas</span>
      <span className={styles.seeAllBadge}>{totalPending}</span>
    </button>
  );

  return (
    <PageSectionCard
      title="Tarefas Pendentes"
      headerRight={headerRight}
      className={pageStyles.customFlexSection}
    >
      {pendingTasks.length === 0 ? (
        <SuccessStateFallback
          icon={<FaCircleCheck size={36} color="currentColor" />}
          title="Tudo concluído!"
          description="Nenhuma tarefa pendente."
          size="small"
          variant="default"
        />
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.thTask}>Tarefa</th>
                <th className={styles.thDate}>Prazo</th>
                <th className={styles.thAssignee}>Responsável</th>
                <th className={styles.thPriority}>Prioridade</th>
              </tr>
            </thead>
            <tbody>
              {pendingTasks.map((task) => {
                // Responsável = assignees (quem deve executar), não
                // assignedBy (quem atribuiu) — são conceitos diferentes, ver
                // RDN Tasks §4. Mostra o primeiro assignee + contagem dos
                // demais quando há mais de um.
                const [firstAssignee, ...otherAssignees] = task.assignees ?? [];
                const hasAssignee = !!firstAssignee;
                const assigneeName = firstAssignee
                  ? otherAssignees.length > 0
                    ? `${firstAssignee.name} +${otherAssignees.length}`
                    : firstAssignee.name
                  : "—";

                return (
                  <tr key={task.id} className={styles.row}>
                    {/* Tarefa */}
                    <td className={styles.tdTask}>
                      <div className={styles.taskCell}>
                        <span
                          className={styles.taskCircle}
                          aria-hidden="true"
                        />
                        <span className={styles.taskTitle}>{task.title}</span>
                      </div>
                    </td>

                    {/* Prazo */}
                    <td className={styles.tdDate}>
                      {task.dueDate ? (
                        <div className={styles.dateCell}>
                          <FaCalendarDays
                            size={11}
                            className={styles.dateIcon}
                          />
                          <span>{formatDate(task.dueDate)}</span>
                        </div>
                      ) : (
                        <span className={styles.noDate}>—</span>
                      )}
                    </td>

                    {/* Responsável */}
                    <td className={styles.tdAssignee}>
                      {hasAssignee ? (
                        <div className={styles.assigneeCell}>
                          <div
                            className={styles.assigneeInitials}
                            style={{ background: avatarColor(firstAssignee.name) }}
                            title={assigneeName}
                            aria-label={assigneeName}
                          >
                            {getInitials(firstAssignee.name)}
                          </div>
                          <span className={styles.assigneeName}>
                            {assigneeName}
                          </span>
                        </div>
                      ) : (
                        <span className={styles.noAssignee}>
                          Sem responsável
                        </span>
                      )}
                    </td>

                    {/* Prioridade */}
                    <td className={styles.tdPriority}>
                      {task.priority ? (
                        <span
                          className={clsx(
                            styles.priorityBadge,
                            PRIORITY_STYLES[task.priority],
                          )}
                        >
                          {PRIORITY_LABELS[task.priority]}
                        </span>
                      ) : (
                        <span className={styles.noPriority}>—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </PageSectionCard>
  );
};

export default EventTasksSection;
