import React, { useCallback, useMemo, useState } from "react";
import { AlterFormLinkedProjectsContext } from "./AlterFormLinkedProjectsContext";
import {
  AlterFormLinkedProjectsContextValue,
  AlterFormLinkedProjectsProviderProps,
} from "./types";
import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export const AlterFormLinkedProjectsProvider: React.FC<
  AlterFormLinkedProjectsProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<EditFormItem | null>(null);

  const open = useCallback((f: EditFormItem) => {
    setForm(f);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<AlterFormLinkedProjectsContextValue>(
    () => ({ isOpen, form, open, close }),
    [isOpen, form, open, close],
  );

  return (
    <AlterFormLinkedProjectsContext.Provider value={value}>
      {children}
    </AlterFormLinkedProjectsContext.Provider>
  );
};

AlterFormLinkedProjectsProvider.displayName = "AlterFormLinkedProjectsProvider";
