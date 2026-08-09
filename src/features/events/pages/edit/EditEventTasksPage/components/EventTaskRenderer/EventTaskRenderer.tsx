import BaseList from "@/shared/components/display/list/BaseList";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import DefaultTaskCard from "@/features/tasks/components/_cards/DefaultTaskCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { LuInbox, LuSearchX } from "react-icons/lu";
import styles from "./EventTaskRenderer.module.scss";
import type { ManualTask } from "@/features/tasks/types/task.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";

interface EventTaskRendererProps {
  view: RenderViewType;
  tasks: ManualTask[];
  hasActiveFilters: boolean;
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onTaskClick?: (task: ManualTask) => void;
  onMarkDone: (task: ManualTask) => void;
  onMarkTodo: (task: ManualTask) => void;
  onCancel: (task: ManualTask) => void;
  onRemove: (task: ManualTask) => void;
}

const EventTaskRenderer = ({
  view,
  tasks,
  hasActiveFilters,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
  onTaskClick,
  onMarkDone,
  onMarkTodo,
  onCancel,
  onRemove,
}: EventTaskRendererProps) => {
  const { isTabletSmallDown } = useResponsive();

  const effectiveView: RenderViewType = isTabletSmallDown ? "list" : view;

  const cardProps = (task: ManualTask) => ({
    task,
    onClick: onTaskClick,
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
          : "Ainda não há tarefas registradas para este evento."
      }
      size="medium"
      variant="minimal"
    />
  );

  if (effectiveView === "grid") {
    return (
      <BaseGrid<ManualTask>
        items={tasks}
        renderCard={(task) => (
          <DefaultTaskCard {...cardProps(task)} variant="grid" />
        )}
        reloadLoading={isLoading}
        minCardWidth={280}
        gap={12}
        maxColumns={4}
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
        <DefaultTaskCard {...cardProps(task)} variant="list" />
      )}
      reloadLoading={isLoading}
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

export default EventTaskRenderer;
