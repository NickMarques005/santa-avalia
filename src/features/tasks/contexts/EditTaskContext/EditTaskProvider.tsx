import React, { useCallback, useMemo, useState } from "react";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { EditTaskContext } from "./EditTaskContext";
import { EditTaskContextValue, EditTaskProviderProps } from "./types";

export const EditTaskProvider: React.FC<EditTaskProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [task, setTask] = useState<ManualTask | null>(null);

  const open = useCallback((t: ManualTask) => {
    setTask(t);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);
  const onExited = useCallback(() => setTask(null), []);

  const value = useMemo<EditTaskContextValue>(
    () => ({ isOpen, task, open, close, onExited }),
    [isOpen, task, open, close, onExited],
  );

  return <EditTaskContext.Provider value={value}>{children}</EditTaskContext.Provider>;
};

EditTaskProvider.displayName = "EditTaskProvider";
