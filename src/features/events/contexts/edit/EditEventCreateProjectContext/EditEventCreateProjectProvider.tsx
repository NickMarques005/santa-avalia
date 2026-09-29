import React, { useCallback, useMemo, useState } from "react";
import { EditEventCreateProjectContext } from "./EditEventCreateProjectContext";
import {
  EditEventCreateProjectContextValue,
  EditEventCreateProjectProviderProps,
} from "./types";

export const EditEventCreateProjectProvider: React.FC<
  EditEventCreateProjectProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<EditEventCreateProjectContextValue>(
    () => ({ isOpen, open, close }),
    [isOpen, open, close],
  );

  return (
    <EditEventCreateProjectContext.Provider value={value}>
      {children}
    </EditEventCreateProjectContext.Provider>
  );
};

EditEventCreateProjectProvider.displayName = "EditEventCreateProjectProvider";
