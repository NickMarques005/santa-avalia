import React, { useCallback, useMemo, useState } from "react";
import { EditEventCreateFormContext } from "./EditEventCreateFormContext";
import {
  CreateEventFormInitialMode,
  EditEventCreateFormContextValue,
  EditEventCreateFormProviderProps,
} from "./types";

export const EditEventCreateFormProvider: React.FC<
  EditEventCreateFormProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [initialMode, setInitialMode] = useState<CreateEventFormInitialMode>("blank");

  const open = useCallback((mode: CreateEventFormInitialMode = "blank") => {
    setInitialMode(mode);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<EditEventCreateFormContextValue>(
    () => ({ isOpen, initialMode, open, close }),
    [isOpen, initialMode, open, close],
  );

  return (
    <EditEventCreateFormContext.Provider value={value}>
      {children}
    </EditEventCreateFormContext.Provider>
  );
};

EditEventCreateFormProvider.displayName = "EditEventCreateFormProvider";
