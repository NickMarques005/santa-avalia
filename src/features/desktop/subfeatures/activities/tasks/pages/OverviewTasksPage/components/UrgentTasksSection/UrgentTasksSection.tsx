import React from "react";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EventTaskCard from "@/features/desktop/components/_cards/EventTaskCard/EventTaskCard";
import { LuFlame, LuArrowRight, LuPlus } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import type { ManualTask } from "@/features/tasks/types/task.types";
import styles from "./UrgentTasksSection.module.scss";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import images from "@/shared/utils/ui/images/images";

interface UrgentTasksSectionProps {
  tasks: ManualTask[];
  onViewAll?: () => void;
  onTaskClick?: (task: ManualTask) => void;
  onMarkDone?: (task: ManualTask) => void;
  onCreateTask?: () => void;
  initialLoading?: boolean;
}

const UrgentTasksSection: React.FC<UrgentTasksSectionProps> = ({
  tasks,
  onTaskClick,
  onViewAll,
  onMarkDone,
  onCreateTask,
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
          <EmptyStateFallback
            title="Tudo em dia por aqui!"
            description="Nenhuma tarefa vence nos próximos dias. Aproveite para planejar o que vem pela frente."
            illustrationSrc={images.state_images.illustrations.small_task_empty}
            illustrationAlt=""
            size="small"
            variant="boxed"
            className={styles.empty}
            cta={
              <div className={styles.emptyActions}>
                {onCreateTask && (
                  <Button scheme="primary" size="sm" leftIcon={LuPlus} onClick={onCreateTask}>
                    Nova tarefa
                  </Button>
                )}
                {onViewAll && (
                  <Button scheme="primary" variant="outline" size="sm" onClick={onViewAll}>
                    Ver minhas tarefas
                  </Button>
                )}
              </div>
            }
          />
        }
        minCardWidth={280}
        maxColumns={3}
        gap={16}
      />
    </ContentSection>
  );
};

export default UrgentTasksSection;
