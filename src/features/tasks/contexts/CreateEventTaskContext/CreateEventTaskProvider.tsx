import React, { useCallback, useMemo, useState } from "react";
import { CreateEventTaskContext } from "./CreateEventTaskContext";
import { CreateEventTaskContextValue, CreateEventTaskProviderProps } from "./types";

export const CreateEventTaskProvider: React.FC<CreateEventTaskProviderProps> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [eventId, setEventId] = useState<string | null>(null);

  const open = useCallback((id?: string) => {
    setEventId(id ?? null);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CreateEventTaskContextValue>(
    () => ({ isOpen, eventId, open, close }),
    [isOpen, eventId, open, close],
  );

  return (
    <CreateEventTaskContext.Provider value={value}>
      {children}
    </CreateEventTaskContext.Provider>
  );
};

CreateEventTaskProvider.displayName = "CreateEventTaskProvider";
