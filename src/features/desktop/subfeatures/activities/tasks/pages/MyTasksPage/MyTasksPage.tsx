import React from "react";
import styles from "./MyTasksPage.module.scss";
import MyTaskControls from "./components/MyTaskControls";
import MyTasksRenderer from "./components/MyTasksRenderer";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import CreatePersonalTaskFloatingPanel from "@/features/desktop/components/CreatePersonalTaskFloatingPanel";
import EditTaskSidebar from "@/features/tasks/components/EditTaskSidebar";
import TaskDetailsSidebar from "@/features/tasks/components/TaskDetailsSidebar";
import { CreatePersonalTaskProvider, useCreatePersonalTask } from "@/features/tasks/contexts/CreatePersonalTaskContext";
import { EditTaskProvider, useEditTask } from "@/features/tasks/contexts/EditTaskContext";
import { TaskDetailsProvider, useTaskDetails } from "@/features/tasks/contexts/TaskDetailsContext";
import { useMyTaskBehavior } from "./hooks/useMyTaskBehavior";
import { useMyTaskControls } from "./hooks/useMyTaskControls";
import { useMyTaskActions } from "./hooks/useMyTaskActions";
import { useOpenTaskFromQueryParam } from "@/features/tasks/hooks/useOpenTaskFromQueryParam";
import type { ManualTask } from "@/features/tasks/types/task.types";

const MyTasksPageContent: React.FC = () => {
  const { statusFilter, setStatusFilter, sortOrder, setSortOrder, view, setView } =
    useMyTaskControls();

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
  } = useMyTaskBehavior({ statusFilter, sortOrder });

  const { handleExport, handleMarkDone, handleMarkTodo, handleCancel, handleRemove, confirmationProps } =
    useMyTaskActions({ tasks });

  const { open: openCreate } = useCreatePersonalTask();
  const { open: openEdit } = useEditTask();
  const { open: openDetails, close: closeDetails } = useTaskDetails();

  // Abre a sidebar direto quando a página é acessada com `?taskId=`, ex.:
  // clique numa notificação de tarefa pessoal.
  useOpenTaskFromQueryParam(openDetails);

  const hasActiveFilters = statusFilter !== "all" || Boolean(debouncedSearch);

  const handleTaskClick = (task: ManualTask) => {
    openDetails(task);
  };

  const handleEditRequested = (task: ManualTask) => {
    closeDetails();
    openEdit(task);
  };

  return (
    <>
      <MyTaskControls
        search={search}
        onSearchChange={onSearchChange}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        view={view}
        onViewChange={setView}
        onExport={handleExport}
        onRefresh={() => refetch()}
        onCreateTask={openCreate}
        isRefreshing={isRefreshing}
      />

      <div className={styles.tasksContainer}>
        <MyTasksRenderer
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
      <CreatePersonalTaskFloatingPanel />
      <EditTaskSidebar />
      <TaskDetailsSidebar
        onEdit={handleEditRequested}
        onMarkDone={handleMarkDone}
        onMarkTodo={handleMarkTodo}
        onCancel={handleCancel}
        onRemove={handleRemove}
      />
    </>
  );
};

const MyTasksPage: React.FC = () => (
  <CreatePersonalTaskProvider>
    <EditTaskProvider>
      <TaskDetailsProvider>
        <MyTasksPageContent />
      </TaskDetailsProvider>
    </EditTaskProvider>
  </CreatePersonalTaskProvider>
);

export default MyTasksPage;
