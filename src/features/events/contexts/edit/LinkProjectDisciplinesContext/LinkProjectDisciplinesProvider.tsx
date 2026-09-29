import React, { useCallback, useMemo, useState } from "react";
import { LinkProjectDisciplinesContext } from "./LinkProjectDisciplinesContext";
import {
  LinkProjectDisciplinesContextValue,
  LinkProjectDisciplinesProviderProps,
  LinkProjectDisciplinesTarget,
} from "./types";

export const LinkProjectDisciplinesProvider: React.FC<
  LinkProjectDisciplinesProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [project, setProject] = useState<LinkProjectDisciplinesTarget | null>(null);

  const open = useCallback((p: LinkProjectDisciplinesTarget) => {
    setProject(p);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<LinkProjectDisciplinesContextValue>(
    () => ({ isOpen, project, open, close }),
    [isOpen, project, open, close],
  );

  return (
    <LinkProjectDisciplinesContext.Provider value={value}>
      {children}
    </LinkProjectDisciplinesContext.Provider>
  );
};

LinkProjectDisciplinesProvider.displayName = "LinkProjectDisciplinesProvider";
