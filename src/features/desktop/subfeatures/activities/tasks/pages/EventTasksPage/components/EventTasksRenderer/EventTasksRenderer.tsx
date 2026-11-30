import SkeletonTaskGridCard from "@/shared/components/feedback/skeleton/card/task/SkeletonTaskGridCard";
import SkeletonTaskListCard from "@/shared/components/feedback/skeleton/card/task/SkeletonTaskListCard";
import BaseList from "@/shared/components/display/list/BaseList";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuInbox, LuSearchX } from "react-icons/lu";
import styles from "./EventTasksRenderer.module.scss";
import type { ManualTask } from "@/features/tasks/types/task.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import EventTaskCard from "@/features/desktop/components/_cards/EventTaskCard";

interface EventTasksRendererProps {
  view: RenderViewType;
  tasks: ManualTask[];
  hasActiveFilters: boolean;
  initialLoading?: boolean;
  isRefreshing?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onTaskClick?: (task: ManualTask) => void;
  onEdit?: (task: ManualTask) => void;
  onMarkDone: (task: ManualTask) => void;
  onMarkTodo: (task: ManualTask) => void;
  onCancel: (task: ManualTask) => void;
  onRemove: (task: ManualTask) => void;
}

const EventTasksRenderer = ({
  view,
  tasks,
  hasActiveFilters,
  initialLoading = false,
  isRefreshing = false,
  currentPage,
  totalPages,
  onPageChange,
  onTaskClick,
  onEdit,
  onMarkDone,
  onMarkTodo,
  onCancel,
  onRemove,
}: EventTasksRendererProps) => {
  const cardProps = (task: ManualTask) => ({
    task,
    onClick: onTaskClick,
    onEdit,
    onMarkDone,
    onMarkTodo,
    onCancel,
    onRemove,
  });

  const emptyComponent = (
    <EmptyStateFallback
      icon={
        hasActiveFilters ? (
          <LuSearchX aria-hidden="true" />
        ) : (
          <LuInbox aria-hidden="true" />
        )
      }
      title="Nenhuma tarefa encontrada"
      description={
        hasActiveFilters
          ? "Não há tarefas que correspondam aos filtros selecionados. Tente ajustar os filtros."
          : "Ainda não há tarefas de eventos por aqui."
      }
      size="medium"
      variant="minimal"
    />
  );

  if (view === "grid") {
    return (
      <BaseGrid<ManualTask>
        items={tasks}
        renderCard={(task) => (
          <EventTaskCard {...cardProps(task)} variant="grid" />
        )}
        initialLoading={initialLoading}
        skeletonCard={<SkeletonTaskGridCard kind="event" />}
        reloadLoading={isRefreshing}
        minCardWidth={280}
        gap={12}
        emptyComponent={emptyComponent}
        usePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        className={styles.grid}
      />
    );
  }

  return (
    <BaseList<ManualTask>
      items={tasks}
      renderItem={(task) => (
        <EventTaskCard {...cardProps(task)} variant="list" />
      )}
      initialLoading={initialLoading}
      skeletonItem={<SkeletonTaskListCard kind="event" />}
      reloadLoading={isRefreshing}
      gap={8}
      emptyComponent={emptyComponent}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      listClassName={styles.list}
    />
  );
};

export default EventTasksRenderer;
