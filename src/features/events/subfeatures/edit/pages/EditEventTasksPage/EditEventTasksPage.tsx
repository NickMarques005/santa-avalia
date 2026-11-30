import React from "react";
import HelpButton from "@/features/documentation/components/HelpButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./EditEventTasksPage.module.scss";
import pageStyles from "../EditEventPages.module.scss";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import EventTaskControls from "./components/EventTaskControls";
import EventTaskRenderer from "./components/EventTaskRenderer";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import CreateEventTaskFloatingPanel from "@/features/tasks/components/CreateEventTaskFloatingPanel";
import EditTaskSidebar from "@/features/tasks/components/EditTaskSidebar";
import TaskDetailsSidebar from "@/features/tasks/components/TaskDetailsSidebar";
import { CreateEventTaskProvider, useCreateEventTask } from "@/features/tasks/contexts/CreateEventTaskContext";
import { EditTaskProvider, useEditTask } from "@/features/tasks/contexts/EditTaskContext";
import { TaskDetailsProvider, useTaskDetails } from "@/features/tasks/contexts/TaskDetailsContext";
import { useEventMainTasks } from "./hooks/useEventMainTasks";
import { useEventTaskBehavior } from "./hooks/useEventTaskBehavior";
import { useEventTaskControls } from "./hooks/useEventTaskControls";
import { useEventTaskActions } from "./hooks/useEventTaskActions";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { useOpenTaskFromQueryParam } from "@/features/tasks/hooks/useOpenTaskFromQueryParam";
import { LuPlus } from "react-icons/lu";
import EventMainTasksSection from "./components/EventMainTasksSection/EventMainTasksSection";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useGetEventProgress } from "@/features/events/services/useGetEventProgress.api";
import clsx from "clsx";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";

const EditEventTasksPageContent: React.FC<{ eventId: string | null }> = ({ eventId }) => {
  const progressQuery = useGetEventProgress({ id: eventId });
  const progressData = progressQuery.data;
  const { phases, progress } = useEventMainTasks(progressData?.data.taskStatuses ?? {});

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
  } = useEventTaskControls();

  const {
    tasks,
    page,
    setPage,
    totalPages,
    total,
    search,
    onSearchChange,
    debouncedSearch,
    initialLoading,
    isRefreshing,
    refetch,
  } = useEventTaskBehavior({ eventId, statusFilter, priorityFilter, relatedTypeFilter, sortOrder });

  const { handleExport, handleMarkDone, handleMarkTodo, handleCancel, handleRemove, confirmationProps } =
    useEventTaskActions({ tasks });

  const { open: openCreate } = useCreateEventTask();
  const { open: openEdit } = useEditTask();
  const { open: openDetails, close: closeDetails } = useTaskDetails();

  // Abre a sidebar direto quando a página vem com ?taskId= (ex.: clique numa atividade de tarefa).
  useOpenTaskFromQueryParam(openDetails);

  const handleTaskClick = (task: ManualTask) => {
    openDetails(task);
  };

  const handleEditRequested = (task: ManualTask) => {
    closeDetails();
    openEdit(task);
  };

  const handleCreateTask = () => {
    if (eventId) openCreate(eventId);
  };

  const summary = `${total} ${total === 1 ? "tarefa" : "tarefas"}`;

  const hasActiveFilters =
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    relatedTypeFilter !== "all" ||
    Boolean(debouncedSearch);

  // As fases/progresso do topo vêm de /progress: sem ele a página montaria com 0%
  if (progressQuery.isLoading) return <EditEventPageSkeleton />;

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer)}>
      <SectionHeader
        title="Tarefas do Evento"
        description={`${summary} • ${progress}% do fluxo do evento concluído`}
        rightContent={
          <>
            <HelpButton
              slug="eventos/introducao/tarefas"
              mobileSize="sm"
              ariaLabel="Ajuda sobre tarefas do evento"
            />
            <Button
              scheme="primary"
              variant="filled"
              leftIcon={LuPlus}
              onClick={handleCreateTask}
              disabled={!eventId}
            >
              Nova Tarefa
            </Button>
          </>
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
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        view={view}
        onViewChange={setView}
        onExport={handleExport}
        onRefresh={() => refetch()}
        isRefreshing={isRefreshing}
      />

      <div className={styles.tasksContainer}>
        <EventTaskRenderer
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

const EditEventTasksPage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  return (
    <CreateEventTaskProvider>
      <EditTaskProvider>
        <TaskDetailsProvider>
          <EditEventTasksPageContent eventId={eventId} />
        </TaskDetailsProvider>
      </EditTaskProvider>
    </CreateEventTaskProvider>
  );
};

export default EditEventTasksPage;
