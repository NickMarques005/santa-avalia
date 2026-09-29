import React, { useCallback, useMemo, useState } from "react";
import { LinkDisciplineProjectsContext } from "./LinkDisciplineProjectsContext";
import {
  LinkDisciplineProjectsContextValue,
  LinkDisciplineProjectsProviderProps,
  LinkDisciplineProjectsTarget,
} from "./types";

export const LinkDisciplineProjectsProvider: React.FC<
  LinkDisciplineProjectsProviderProps
> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [discipline, setDiscipline] = useState<LinkDisciplineProjectsTarget | null>(null);

  const open = useCallback((d: LinkDisciplineProjectsTarget) => {
    setDiscipline(d);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<LinkDisciplineProjectsContextValue>(
    () => ({ isOpen, discipline, open, close }),
    [isOpen, discipline, open, close],
  );

  return (
    <LinkDisciplineProjectsContext.Provider value={value}>
      {children}
    </LinkDisciplineProjectsContext.Provider>
  );
};

LinkDisciplineProjectsProvider.displayName = "LinkDisciplineProjectsProvider";
