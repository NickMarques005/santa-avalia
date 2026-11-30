import React from "react";
import { LuCircleCheck, LuSquareCheckBig } from "react-icons/lu";
import styles from "./EventTasksSection.module.scss";
import { EventTasksSectionProps } from "./types";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import SuccessStateFallback from "@/shared/components/feedback/success-state/SuccessStateFallback/SuccessStateFallback";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import TaskRow from "./components/TaskRow";
import TasksSkeleton from "./components/TasksSkeleton";
import TasksStatusBanner from "./components/TasksStatusBanner";
import SectionAsyncBody from "../SectionAsyncBody";
import SectionViewAllLink from "../SectionViewAllLink";

const EventTasksSection: React.FC<EventTasksSectionProps> = ({
  eventId,
  tasks,
  loadState,
}) => {
  const tasksPath = CompleteCurrentEventEditPaths.TASKS.replace(":id", eventId);

  const description = tasks
    ? `${tasks.pending} ${tasks.pending === 1 ? "pendente" : "pendentes"} de ${tasks.total}`
    : undefined;

  return (
    <PageSectionCard
      title="Tarefas"
      description={description}
      icon={LuSquareCheckBig}
      iconSize={22}
      showIconWrapper={false}
      alignDescriptionWithTitle
      hasDivider={false}
      headerRight={<SectionViewAllLink to={tasksPath} ariaLabel="Ver todas as tarefas" />}
      className={styles.section}
    >
      <div className={styles.body}>
        <SectionAsyncBody state={loadState} skeleton={<TasksSkeleton />}>
          {tasks && tasks.pending === 0 && (
            <SuccessStateFallback
              icon={<LuCircleCheck size={36} color="currentColor" />}
              title={tasks.total === 0 ? "Nenhuma tarefa ainda" : "Tudo concluído!"}
              description={
                tasks.total === 0
                  ? "Crie tarefas para organizar o que falta no evento."
                  : "Nenhuma tarefa pendente."
              }
              size="small"
              variant="default"
            />
          )}

          {tasks && tasks.pending > 0 && (
            <>
              <ul className={styles.list}>
                {tasks.items.map((task) => (
                  <TaskRow key={task.id} task={task} to={tasksPath} />
                ))}
              </ul>
              <TasksStatusBanner overdueCount={tasks.overdue} />
            </>
          )}
        </SectionAsyncBody>
      </div>
    </PageSectionCard>
  );
};

export default EventTasksSection;
