import React, { useCallback, useMemo, useState } from "react";
import { EditEventSessionSettingsContext } from "./EditEventSessionSettingsContext";
import {
  EditEventSessionSettingsContextValue,
  EditEventSessionSettingsProviderProps,
} from "./types";

export const EditEventSessionSettingsProvider: React.FC<
  EditEventSessionSettingsProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<EditEventSessionSettingsContextValue>(
    () => ({ isOpen, open, close }),
    [isOpen, open, close],
  );

  return (
    <EditEventSessionSettingsContext.Provider value={value}>
      {children}
    </EditEventSessionSettingsContext.Provider>
  );
};

EditEventSessionSettingsProvider.displayName = "EditEventSessionSettingsProvider";
