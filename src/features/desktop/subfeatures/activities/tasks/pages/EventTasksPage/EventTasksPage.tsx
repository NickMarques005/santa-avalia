import React, { useEffect, useMemo, useState } from "react";
import styles from "./EventTasksPage.module.scss";
import EventTasksControls from "./components/EventTasksControls";
import EventTasksRenderer from "./components/EventTasksRenderer";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useEventTasksBehavior } from "./hooks/useEventTasksBehavior";
import { useEventTasksControls } from "./hooks/useEventTasksControls";
import { useEventTasksActions } from "./hooks/useEventTasksActions";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { mockEventScopedTasks } from "./mocks/eventTasksMockData";

const EVENT_TASKS_PAGE_SIZE = 20;

const EventTasksPage: React.FC = () => {
  const {
    localTasks,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    refreshTasks,
    setTaskStatus,
    removeTask,
  } = useEventTasksBehavior(mockEventScopedTasks);

  const {
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    eventFilter,
    setEventFilter,
    overdueOnly,
    setOverdueOnly,
    overdueCount,
    sortOrder,
    setSortOrder,
    view,
    setView,
    statusCounts,
    eventOptions,
    filteredTasks,
  } = useEventTasksControls(localTasks, debouncedSearch);

  const {
    handleExport,
    handleMarkDone,
    handleMarkTodo,
    handleCancel,
    handleRemove,
    confirmationProps,
  } = useEventTasksActions({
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
    eventFilter,
    overdueOnly,
    sortOrder,
    debouncedSearch,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTasks.length / EVENT_TASKS_PAGE_SIZE),
  );
  const pageTasks = useMemo(
    () =>
      filteredTasks.slice(
        page * EVENT_TASKS_PAGE_SIZE,
        page * EVENT_TASKS_PAGE_SIZE + EVENT_TASKS_PAGE_SIZE,
      ),
    [filteredTasks, page],
  );

  const hasActiveFilters =
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    eventFilter.length > 0 ||
    overdueOnly ||
    Boolean(debouncedSearch);

  const handleTaskClick = (task: ManualTask) => {
    console.log("Task clicked:", task);
  };

  const handleCreateTask = () => {
    // TODO: abrir fluxo "escolha um evento primeiro" antes do formulário
    console.log("Criar tarefa de evento");
  };

  return (
    <div className={styles.page}>
      <EventTasksControls
        search={search}
        onSearchChange={onSearchChange}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        statusCounts={statusCounts}
        totalCount={localTasks.length}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        eventOptions={eventOptions}
        eventFilter={eventFilter}
        onEventFilterChange={setEventFilter}
        overdueOnly={overdueOnly}
        onOverdueOnlyChange={setOverdueOnly}
        overdueCount={overdueCount}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        view={view}
        onViewChange={setView}
        onExport={handleExport}
        onRefresh={refreshTasks}
        onCreateTask={handleCreateTask}
        isRefreshing={isRefreshing}
      />

      <div className={styles.tasksContainer}>
        <EventTasksRenderer
          view={view}
          tasks={pageTasks}
          hasActiveFilters={hasActiveFilters}
          isLoading={isRefreshing}
          currentPage={page + 1}
          totalPages={totalPages}
          onPageChange={(next) => setPage(next - 1)}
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

export default EventTasksPage;
