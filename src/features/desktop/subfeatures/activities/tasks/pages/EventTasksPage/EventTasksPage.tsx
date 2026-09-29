import React from "react";
import styles from "./EventTasksPage.module.scss";
import EventTasksControls from "./components/EventTasksControls";
import EventTasksRenderer from "./components/EventTasksRenderer";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import CreateEventTaskFloatingPanel from "@/features/tasks/components/CreateEventTaskFloatingPanel";
import EditTaskSidebar from "@/features/tasks/components/EditTaskSidebar";
import TaskDetailsSidebar from "@/features/tasks/components/TaskDetailsSidebar";
import { CreateEventTaskProvider, useCreateEventTask } from "@/features/tasks/contexts/CreateEventTaskContext";
import { EditTaskProvider, useEditTask } from "@/features/tasks/contexts/EditTaskContext";
import { TaskDetailsProvider, useTaskDetails } from "@/features/tasks/contexts/TaskDetailsContext";
import { useEventTasksBehavior } from "./hooks/useEventTasksBehavior";
import { useEventTasksControls } from "./hooks/useEventTasksControls";
import { useEventTasksActions } from "./hooks/useEventTasksActions";
import { useOpenTaskFromQueryParam } from "@/features/tasks/hooks/useOpenTaskFromQueryParam";
import type { ManualTask } from "@/features/tasks/types/task.types";

const EventTasksPageContent: React.FC = () => {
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
    eventOptions,
  } = useEventTasksControls();

  const {
    tasks,
    page,
    setPage,
    totalPages,
    search,
    onSearchChange,
    debouncedSearch,
    initialLoading,
    isRefreshing,
    refetch,
  } = useEventTasksBehavior({ eventFilter, statusFilter, priorityFilter, overdueOnly, sortOrder });

  const { handleExport, handleMarkDone, handleMarkTodo, handleCancel, handleRemove, confirmationProps } =
    useEventTasksActions({ tasks });

  const { open: openCreate } = useCreateEventTask();
  const { open: openEdit } = useEditTask();
  const { open: openDetails, close: closeDetails } = useTaskDetails();

  // Abre a sidebar direto quando a página é acessada com `?taskId=`, ex.:
  // clique numa notificação de tarefa vinculada a um evento.
  useOpenTaskFromQueryParam(openDetails);

  const hasActiveFilters =
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    eventFilter.length > 0 ||
    overdueOnly ||
    Boolean(debouncedSearch);

  const handleTaskClick = (task: ManualTask) => {
    openDetails(task);
  };

  const handleEditRequested = (task: ManualTask) => {
    closeDetails();
    openEdit(task);
  };

  const handleCreateTask = () => {
    // Sem eventId — CreateEventTaskFloatingPanel abre com passo de escolha
    // de evento primeiro (visão cross-evento, ver useCreateEventTaskBehavior).
    openCreate();
  };

  return (
    <div className={styles.page}>
      <EventTasksControls
        search={search}
        onSearchChange={onSearchChange}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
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
        onRefresh={() => refetch()}
        onCreateTask={handleCreateTask}
        isRefreshing={isRefreshing}
      />

      <div className={styles.tasksContainer}>
        <EventTasksRenderer
          view={view}
          tasks={tasks}
          hasActiveFilters={hasActiveFilters}
          initialLoading={initialLoading}
          isRefreshing={isRefreshing}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          onTaskClick={handleTaskClick}
          onEdit={handleEditRequested}
          onMarkDone={handleMarkDone}
          onMarkTodo={handleMarkTodo}
          onCancel={handleCancel}
          onRemove={handleRemove}
        />
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
      <CreateEventTaskFloatingPanel />
      <EditTaskSidebar />
      <TaskDetailsSidebar
        onEdit={handleEditRequested}
        onMarkDone={handleMarkDone}
        onMarkTodo={handleMarkTodo}
        onCancel={handleCancel}
        onRemove={handleRemove}
      />
    </div>
  );
};

const EventTasksPage: React.FC = () => (
  <CreateEventTaskProvider>
    <EditTaskProvider>
      <TaskDetailsProvider>
        <EventTasksPageContent />
      </TaskDetailsProvider>
    </EditTaskProvider>
  </CreateEventTaskProvider>
);

export default EventTasksPage;
