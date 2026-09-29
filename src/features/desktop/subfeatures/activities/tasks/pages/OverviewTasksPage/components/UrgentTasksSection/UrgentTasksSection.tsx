import React from "react";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EventTaskCard from "@/features/tasks/components/_cards/EventTaskCard/EventTaskCard";
import { LuFlame, LuArrowRight } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import type { ManualTask } from "@/features/tasks/types/task.types";
import styles from "./UrgentTasksSection.module.scss";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";

interface UrgentTasksSectionProps {
  tasks: ManualTask[];
  onViewAll?: () => void;
  onTaskClick?: (task: ManualTask) => void;
  onMarkDone?: (task: ManualTask) => void;
  initialLoading?: boolean;
}

const UrgentTasksSection: React.FC<UrgentTasksSectionProps> = ({
  tasks,
  onTaskClick,
  onMarkDone,
  initialLoading = false,
}) => {
  return (
    <ContentSection
      title="Tarefas urgentes"
      groupIcon={LuFlame}
      showIconWrapper
      headerSmallContent={
        <ButtonLink
          href="#"
          variant="outline"
          scheme="primary"
          size="sm"
          rightIcon={LuArrowRight}
        >
          Ver todas
        </ButtonLink>
      }
      contentClassName={styles.content}
    >
      <BaseGrid
        items={tasks}
        renderCard={(task) => (
          <EventTaskCard
            task={task}
            variant="grid"
            onClick={onTaskClick}
            onMarkDone={onMarkDone}
          />
        )}
        isEmpty={tasks.length === 0}
        initialLoading={initialLoading}
        emptyComponent={
          <p className={styles.emptyText}>Nenhuma tarefa urgente no momento.</p>
        }
        minCardWidth={280}
        maxColumns={3}
        gap={16}
      />
    </ContentSection>
  );
};

export default UrgentTasksSection;
