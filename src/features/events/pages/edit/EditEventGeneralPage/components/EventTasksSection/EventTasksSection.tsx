import React from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import DashboardEventTaskCard from "@/shared/components/display/card/task/DashboardEventTaskCard";
import styles from "./EventTasksSection.module.scss";
import { getOldestIncompleteTasks } from "@/shared/utils/event/eventTask.helpers";
import { EventTasksSectionProps } from "./types";
import SuccessStateFallback from "@/shared/components/feedback/success-state/SuccessStateFallback/SuccessStateFallback";
import { AppTask } from "@/shared/types/features/task/task.types";
import { FaArrowRight, FaCircleCheck, FaListCheck } from "react-icons/fa6";

const EventTasksSection: React.FC<EventTasksSectionProps> = ({
  tasks,
  onViewAllTasks,
  maxItems = 5,
}) => {
  const incompleteTasks: AppTask[] = getOldestIncompleteTasks(tasks, maxItems);
  const totalIncompleteTasks = tasks.filter(
    (t) => t.status !== "done" && t.status !== "cancelled",
  ).length;
  return (
    <div className={"dashboard-card"}>
      <div className={"dashboard-card-header"}>
        <h3 className={"dashboard-card-title"}>
          <div className={"dashboard-card-icon-wrapper"}>
            <FaListCheck size={18} color="currentColor" />
          </div>
          Tarefas Pendentes
        </h3>
        <button
          className={styles.taskSeeMore}
          onClick={() => onViewAllTasks?.()}
          aria-label="Ver todas as tarefas"
          type="button"
        >
          <span>Ver todas</span>
          <span className={styles.taskSeeMoreCount}>
            {totalIncompleteTasks}
          </span>
        </button>
      </div>

      <div className={"dashboard-card-content"}>
        <div className={styles.tasksContent}>
          <div className={styles.tasksList}>
            <BaseList<AppTask>
              items={incompleteTasks}
              renderItem={(task) => (
                <DashboardEventTaskCard key={task.id} task={task} />
              )}
              gap={8}
              emptyComponent={
                <SuccessStateFallback
                  icon={<FaCircleCheck size={48} color={"currentColor"} />}
                  title="Tudo concluído!"
                  description="Todas as tarefas até o momento foram finalizadas com sucesso."
                  size="medium"
                  variant="default"
                />
              }
              containerClassName={styles.listContainer}
              listClassName={styles.listWrapper}
            />
          </div>

          {totalIncompleteTasks > maxItems && (
            <button
              className={styles.viewAllButton}
              onClick={() => onViewAllTasks?.()}
            >
              <span>Ver todas as {totalIncompleteTasks} tarefas</span>
              <FaArrowRight size={14} color="currentColor" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventTasksSection;
