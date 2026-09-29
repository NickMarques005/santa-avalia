import React, { useCallback, useMemo, useState } from "react";
import { CreatePersonalTaskContext } from "./CreatePersonalTaskContext";
import { CreatePersonalTaskContextValue, CreatePersonalTaskProviderProps } from "./types";

export const CreatePersonalTaskProvider: React.FC<CreatePersonalTaskProviderProps> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CreatePersonalTaskContextValue>(
    () => ({ isOpen, open, close }),
    [isOpen, open, close],
  );

  return (
    <CreatePersonalTaskContext.Provider value={value}>
      {children}
    </CreatePersonalTaskContext.Provider>
  );
};

CreatePersonalTaskProvider.displayName = "CreatePersonalTaskProvider";
