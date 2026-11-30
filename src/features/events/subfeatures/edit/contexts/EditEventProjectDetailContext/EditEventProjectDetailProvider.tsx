import React, { useCallback, useMemo, useState } from "react";
import { EditEventProjectDetailContext } from "./EditEventProjectDetailContext";
import {
  EditEventProjectDetailContextValue,
  EditEventProjectDetailProviderProps,
} from "./types";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

export const EditEventProjectDetailProvider: React.FC<
  EditEventProjectDetailProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [project, setProject] = useState<EditProjectItem | null>(null);

  const open = useCallback((p: EditProjectItem) => {
    setProject(p);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const onExited = useCallback(() => setProject(null), []);

  const value = useMemo<EditEventProjectDetailContextValue>(
    () => ({ isOpen, project, open, close, onExited }),
    [isOpen, project, open, close, onExited],
  );

  return (
    <EditEventProjectDetailContext.Provider value={value}>
      {children}
    </EditEventProjectDetailContext.Provider>
  );
};

EditEventProjectDetailProvider.displayName = "EditEventProjectDetailProvider";
