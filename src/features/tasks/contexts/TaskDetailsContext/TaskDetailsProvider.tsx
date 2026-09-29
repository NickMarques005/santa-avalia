import React, { useCallback, useMemo, useState } from "react";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { TaskDetailsContext } from "./TaskDetailsContext";
import { TaskDetailsContextValue, TaskDetailsProviderProps } from "./types";

export const TaskDetailsProvider: React.FC<TaskDetailsProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [task, setTask] = useState<ManualTask | null>(null);

  const open = useCallback((t: ManualTask) => {
    setTask(t);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);
  const onExited = useCallback(() => setTask(null), []);

  const value = useMemo<TaskDetailsContextValue>(
    () => ({ isOpen, task, open, close, onExited }),
    [isOpen, task, open, close, onExited],
  );

  return <TaskDetailsContext.Provider value={value}>{children}</TaskDetailsContext.Provider>;
};

TaskDetailsProvider.displayName = "TaskDetailsProvider";
