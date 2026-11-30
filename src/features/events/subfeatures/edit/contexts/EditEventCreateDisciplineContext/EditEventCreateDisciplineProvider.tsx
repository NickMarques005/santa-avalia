import React, { useCallback, useMemo, useState } from "react";
import { EditEventCreateDisciplineContext } from "./EditEventCreateDisciplineContext";
import {
  EditEventCreateDisciplineContextValue,
  EditEventCreateDisciplineProviderProps,
} from "./types";

export const EditEventCreateDisciplineProvider: React.FC<
  EditEventCreateDisciplineProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<EditEventCreateDisciplineContextValue>(
    () => ({ isOpen, open, close }),
    [isOpen, open, close],
  );

  return (
    <EditEventCreateDisciplineContext.Provider value={value}>
      {children}
    </EditEventCreateDisciplineContext.Provider>
  );
};

EditEventCreateDisciplineProvider.displayName = "EditEventCreateDisciplineProvider";
