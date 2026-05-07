import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useMemo } from "react";
import styles from "./EditEventTasksPage.module.scss";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import DefaultTaskCard from "@/shared/components/display/card/task/DefaultTaskCard";
import { AppTask } from "@/shared/types/features/task/task.types";
import { useEventTaskBehavior } from "./hooks/useEventTaskBehavior";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import pageStyles from "../EditEventPages.module.scss";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import EventTaskToolbar from "./components/EventTaskToolbar";
import { RiRefreshLine } from "react-icons/ri";

const mockTasks: AppTask[] = [
  {
    id: "task-1",
    title: "Revisar propostas de projeto",
    description: "Analisar e aprovar as propostas submetidas pelos alunos",
    status: "todo",
    priority: "high",
    scope: "event",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["projetos", "urgente"],
  },
  {
    id: "task-2",
    title: "Configurar formulário de avaliação",
    description: "Criar formulário para feedback dos estudantes",
    status: "in_progress",
    priority: "medium",
    scope: "event",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["formulário"],
  },
  {
    id: "task-3",
    title: "Atualizar documentação do evento",
    description: "Documentar alterações nas diretrizes",
    status: "done",
    priority: "low",
    scope: "event",
    completed: true,
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["docs"],
  },
  {
    id: "task-4",
    title: "Responder dúvidas no chat",
    description: "Há mensagens pendentes de resposta",
    status: "blocked",
    priority: "critical",
    scope: "event",
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["chat", "suporte"],
  },
  {
    id: "task-5",
    title: "Preparar relatório mensal",
    description: "Consolidar métricas e resultados do mês",
    status: "todo",
    priority: "medium",
    scope: "project",
    dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["relatório"],
  },
];

const EditEventTasksPage: React.FC = () => {
  const { isTabletSmallDown } = useResponsive();
  const allTasks = useMemo(() => {
    return mockTasks;
  }, []);

  const {
    filteredTasks,
    timeRange,
    setTimeRange,
    priorityFilter,
    setPriorityFilter,
    statusFilter,
    setStatusFilter,
    pendingCount,
    overdueCount,
    completedCount,
    exportToCSV,
    refreshTasks,
    isRefreshing,
  } = useEventTaskBehavior(allTasks, {
    initialTimeRange: "all",
    initialPriorityFilter: "all",
    initialStatusFilter: "all",
    initialScopeFilter: "all",
    autoSort: true,
  });

  const handleTaskClick = (task: AppTask) => {
    console.log("Task clicked:", task);
  };

  const handleMenuClick = (taskId: string) => {
    console.log("Menu clicked for task:", taskId);
  };

  const handleExport = () => {
    const timestamp = new Date().toISOString().split("T")[0];
    const filename = `tarefas-evento-${timestamp}.csv`;
    exportToCSV(filename);
  };
  const handleRefresh = async () => {
    await refreshTasks();
  };

  const formatTaskSummary = () => {
    const parts: string[] = [];
    if (filteredTasks.length === 0) {
      return "Nenhuma tarefa encontrada";
    }
    parts.push(
      `${filteredTasks.length} ${filteredTasks.length === 1 ? "tarefa" : "tarefas"}`,
    );
    if (pendingCount > 0) {
      parts.push(`${pendingCount} pendente${pendingCount !== 1 ? "s" : ""}`);
    }
    if (overdueCount > 0) {
      parts.push(`${overdueCount} atrasada${overdueCount !== 1 ? "s" : ""}`);
    }
    if (completedCount > 0) {
      parts.push(
        `${completedCount} concluída${completedCount !== 1 ? "s" : ""}`,
      );
    }
    return parts.join(" • ");
  };

  const emptyDescription =
    timeRange !== "all" || priorityFilter !== "all" || statusFilter !== "all"
      ? "Não há tarefas que correspondam aos filtros selecionados. Tente ajustar os filtros."
      : "Ainda não há tarefas registradas para este evento.";

  return (
    <div className={pageStyles.content}>
      <SectionHeader
        title="Tarefas do Evento"
        description={formatTaskSummary()}
        rightContent={
          <div className={styles.headerActions}>
            <Button
              scheme="neutral"
              variant="outline"
              rightIcon={RiRefreshLine}
              onClick={handleRefresh}
              disabled={isRefreshing}
              loading={isRefreshing}
            >
              Atualizar
            </Button>
          </div>
        }
      />

      <EventTaskToolbar
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        onExport={handleExport}
      />

      <div className={styles.tasksContainer}>
        {isTabletSmallDown ? (
          <VirtualizedList<AppTask>
            items={filteredTasks}
            itemHeight={146}
            gap={8}
            overscan={5}
            renderItem={(task) => (
              <DefaultTaskCard
                task={task}
                variant="list"
                onClick={handleTaskClick}
                onMenuClick={handleMenuClick}
              />
            )}
            emptyComponent={
              <EmptyStateFallback
                title="Nenhuma tarefa encontrada"
                description={emptyDescription}
                size="medium"
                centered
              />
            }
            className={styles.tasksList}
          />
        ) : (
          <VirtualizedGrid<AppTask>
            items={filteredTasks}
            renderCard={(task) => (
              <DefaultTaskCard
                task={task}
                variant="grid"
                onClick={handleTaskClick}
                onMenuClick={handleMenuClick}
              />
            )}
            rowHeight={264}
            minCardWidth={280}
            gap={8}
            overscan={2}
            maxColumns={3}
            emptyComponent={
              <EmptyStateFallback
                title="Nenhuma tarefa encontrada"
                description={emptyDescription}
                size="medium"
                centered
              />
            }
            className={styles.tasksGrid}
          />
        )}
      </div>
    </div>
  );
};

export default EditEventTasksPage;
