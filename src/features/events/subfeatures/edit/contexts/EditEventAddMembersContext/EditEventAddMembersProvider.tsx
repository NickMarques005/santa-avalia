import React, { useCallback, useMemo, useState } from "react";
import { EditEventAddMembersContext } from "./EditEventAddMembersContext";
import {
  EditEventAddMembersContextValue,
  EditEventAddMembersProviderProps,
} from "./types";

export const EditEventAddMembersProvider: React.FC<EditEventAddMembersProviderProps> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<EditEventAddMembersContextValue>(
    () => ({ isOpen, open, close }),
    [isOpen, open, close],
  );

  return (
    <EditEventAddMembersContext.Provider value={value}>
      {children}
    </EditEventAddMembersContext.Provider>
  );
};

EditEventAddMembersProvider.displayName = "EditEventAddMembersProvider";
