import React, { useCallback, useMemo, useState } from "react";
import styles from "./MyTasksPage.module.scss";
import { mockMyTasks } from "@/shared/mocks/myTasksMockData";
import { AppTask } from "@/shared/types/features/task/task.types";
import { MyTaskSortType } from "@/shared/constants/options/dropdown/task/taskSortDropdown.options";
import { MyTaskFilterType } from "@/shared/constants/options/dropdown/task/taskFilterDropdown.options";
import MyTasksToolbar from "./components/MyTasksToolbar";
import MyTaskList from "./components/MyTaskList";

const MyTasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<AppTask[]>(() => mockMyTasks.slice());
  const [sort, setSort] = useState<MyTaskSortType>("priority_desc");
  const [filter, setFilter] = useState<MyTaskFilterType>("all");

  const handleCreate = useCallback(() => {
    console.log("Criar tarefa");
  }, []);

  const handleBulk = useCallback((action: string) => {
    console.log("Ação em massa:", action);
  }, []);

  const onToggleDone = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: !t.completed,
              status: !t.completed
                ? "done"
                : t.status === "done"
                  ? "todo"
                  : t.status,
              updatedAt: new Date().toISOString(),
            }
          : t,
      ),
    );
  }, []);

  const onOpenMenu = useCallback((id: string) => {
    console.log("Abrir menu da task:", id);
  }, []);

  const personal = useMemo(
    () => tasks.filter((t) => t.scope === "personal"),
    [tasks],
  );

  return (
    <div className={styles.view}>
      <div className={styles.toolbarWrapper}>
        <MyTasksToolbar
          sort={sort}
          onSortChange={setSort}
          filter={filter}
          onFilterChange={setFilter}
          onCreateTask={handleCreate}
          onBulkAction={handleBulk}
        />
      </div>

      <MyTaskList
        tasks={personal}
        onToggleDone={onToggleDone}
        onOpenMenu={onOpenMenu}
      />
    </div>
  );
};

export default MyTasksPage;
