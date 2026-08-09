import React, { useEffect, useMemo, useState } from "react";
import styles from "./MyTasksPage.module.scss";
import MyTaskControls from "./components/MyTaskControls";
import MyTasksRenderer from "./components/MyTasksRenderer";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useMyTaskBehavior } from "./hooks/useMyTaskBehavior";
import { useMyTaskControls } from "./hooks/useMyTaskControls";
import { useMyTaskActions } from "./hooks/useMyTaskActions";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { mockMyTasks } from "@/shared/mocks/myTasksMockData";

const TASKS_PAGE_SIZE = 20;

const MyTasksPage: React.FC = () => {
  const {
    localTasks,
    isRefreshing,
    search,
    debouncedSearch,
    onSearchChange,
    refreshTasks,
    setTaskStatus,
    removeTask,
  } = useMyTaskBehavior(mockMyTasks);

  const {
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
    view,
    setView,
    statusCounts,
    filteredTasks,
  } = useMyTaskControls(localTasks, debouncedSearch);

  const {
    handleExport,
    handleMarkDone,
    handleMarkTodo,
    handleCancel,
    handleRemove,
    confirmationProps,
  } = useMyTaskActions({
    filteredTasks,
    onSetStatus: setTaskStatus,
    onRemoveTask: removeTask,
  });

  const [page, setPage] = useState(0);
  useEffect(() => setPage(0), [statusFilter, sortOrder, debouncedSearch]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTasks.length / TASKS_PAGE_SIZE),
  );
  const pageTasks = useMemo(
    () =>
      filteredTasks.slice(
        page * TASKS_PAGE_SIZE,
        page * TASKS_PAGE_SIZE + TASKS_PAGE_SIZE,
      ),
    [filteredTasks, page],
  );

  const hasActiveFilters = statusFilter !== "all" || Boolean(debouncedSearch);

  const handleTaskClick = (task: ManualTask) => {
    console.log("Task clicked:", task);
  };

  return (
    <>
      <MyTaskControls
        search={search}
        onSearchChange={onSearchChange}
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
        <MyTasksRenderer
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
    </>
  );
};

export default MyTasksPage;
