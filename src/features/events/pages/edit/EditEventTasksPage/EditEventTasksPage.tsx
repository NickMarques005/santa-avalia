import React, { useEffect, useMemo, useState } from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./EditEventTasksPage.module.scss";
import pageStyles from "../EditEventPages.module.scss";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import EventTaskControls from "./components/EventTaskControls";
import EventTaskRenderer from "./components/EventTaskRenderer";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useEventMainTasks } from "./hooks/useEventMainTasks";
import { useEventTaskBehavior } from "./hooks/useEventTaskBehavior";
import { useEventTaskControls } from "./hooks/useEventTaskControls";
import { useEventTaskActions } from "./hooks/useEventTaskActions";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { LuPlus } from "react-icons/lu";
import { mockEventMainTaskStatuses } from "@/features/events/mocks/eventTaskStatMockData";
import { mockEventTasks } from "@/features/events/mocks/eventTaskMockData";
import EventMainTasksSection from "./components/EventMainTasksSection/EventMainTasksSection";
import clsx from "clsx";

const TASKS_PAGE_SIZE = 12;

const EditEventTasksPage: React.FC = () => {
  const { phases, progress } = useEventMainTasks(mockEventMainTaskStatuses);

  const {
    localTasks,
    search,
    debouncedSearch,
    onSearchChange,
    setTaskStatus,
    removeTask,
    refreshTasks,
    isRefreshing,
  } = useEventTaskBehavior(mockEventTasks);

  const {
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    relatedTypeFilter,
    setRelatedTypeFilter,
    sortOrder,
    setSortOrder,
    view,
    setView,
    statusCounts,
    filteredTasks,
  } = useEventTaskControls(localTasks, debouncedSearch);

  const {
    handleExport,
    handleMarkDone,
    handleMarkTodo,
    handleCancel,
    handleRemove,
    confirmationProps,
  } = useEventTaskActions({
    filteredTasks,
    onSetStatus: setTaskStatus,
    onRemoveTask: removeTask,
  });

  const [page, setPage] = useState(0);

  useEffect(() => {
    setPage(0);
  }, [
    statusFilter,
    priorityFilter,
    relatedTypeFilter,
    sortOrder,
    debouncedSearch,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTasks.length / TASKS_PAGE_SIZE),
  );

  const pageTasks = useMemo(() => {
    const start = page * TASKS_PAGE_SIZE;
    return filteredTasks.slice(start, start + TASKS_PAGE_SIZE);
  }, [filteredTasks, page]);

  const handleTaskClick = (task: ManualTask) => {
    console.log("Task clicked:", task);
  };

  const handleCreateTask = () => {
    console.log("Criar nova tarefa");
  };

  const summary = useMemo(() => {
    const doneCount = localTasks.filter((t) => t.status === "done").length;
    const inProgressCount = localTasks.filter(
      (t) => t.status === "in_progress",
    ).length;
    const pendingCount = localTasks.filter((t) => t.status === "todo").length;
    const parts = [
      `${localTasks.length} ${localTasks.length === 1 ? "tarefa" : "tarefas"}`,
    ];
    if (doneCount > 0)
      parts.push(`${doneCount} concluída${doneCount !== 1 ? "s" : ""}`);
    if (inProgressCount > 0) parts.push(`${inProgressCount} em andamento`);
    if (pendingCount > 0)
      parts.push(`${pendingCount} pendente${pendingCount !== 1 ? "s" : ""}`);
    return parts.join(" • ");
  }, [localTasks]);

  const hasActiveFilters =
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    relatedTypeFilter !== "all" ||
    Boolean(debouncedSearch);

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <SectionHeader
        title="Tarefas do Evento"
        description={`${summary} • ${progress}% do fluxo do evento concluído`}
        rightContent={
          <Button
            scheme="primary"
            variant="filled"
            leftIcon={LuPlus}
            onClick={handleCreateTask}
          >
            Nova Tarefa
          </Button>
        }
      />

      <EventMainTasksSection phases={phases} />

      <EventTaskControls
        search={search}
        onSearchChange={onSearchChange}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        relatedTypeFilter={relatedTypeFilter}
        onRelatedTypeFilterChange={setRelatedTypeFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        statusCounts={statusCounts}
        totalCount={localTasks.length}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        view={view}
        onViewChange={setView}
        onExport={handleExport}
        onRefresh={refreshTasks}
        isRefreshing={isRefreshing}
      />

      <div className={styles.tasksContainer}>
        <EventTaskRenderer
          view={view}
          tasks={pageTasks}
          hasActiveFilters={hasActiveFilters}
          isLoading={isRefreshing}
          currentPage={page + 1}
          totalPages={totalPages}
          onPageChange={(nextPage) => setPage(nextPage - 1)}
          onTaskClick={handleTaskClick}
          onMarkDone={handleMarkDone}
          onMarkTodo={handleMarkTodo}
          onCancel={handleCancel}
          onRemove={handleRemove}
        />
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default EditEventTasksPage;
