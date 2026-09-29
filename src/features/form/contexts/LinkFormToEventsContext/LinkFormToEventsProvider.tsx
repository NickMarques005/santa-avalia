import React, { useCallback, useMemo, useState } from "react";
import { LinkFormToEventsContext } from "./LinkFormToEventsContext";
import {
  LinkFormToEventsContextValue,
  LinkFormToEventsProviderProps,
} from "./types";

export const LinkFormToEventsProvider: React.FC<
  LinkFormToEventsProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formId, setFormId] = useState<string | null>(null);

  const open = useCallback((id: string) => {
    setFormId(id);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<LinkFormToEventsContextValue>(
    () => ({ isOpen, formId, open, close }),
    [isOpen, formId, open, close],
  );

  return (
    <LinkFormToEventsContext.Provider value={value}>
      {children}
    </LinkFormToEventsContext.Provider>
  );
};

LinkFormToEventsProvider.displayName = "LinkFormToEventsProvider";
