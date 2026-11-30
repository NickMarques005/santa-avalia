import React, { useCallback, useMemo, useState } from "react";
import { AddDisciplineTemplatesContext } from "./AddDisciplineTemplatesContext";
import {
  AddDisciplineTemplatesContextValue,
  AddDisciplineTemplatesProviderProps,
} from "./types";

export const AddDisciplineTemplatesProvider: React.FC<AddDisciplineTemplatesProviderProps> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<AddDisciplineTemplatesContextValue>(
    () => ({ isOpen, open, close }),
    [isOpen, open, close],
  );

  return (
    <AddDisciplineTemplatesContext.Provider value={value}>
      {children}
    </AddDisciplineTemplatesContext.Provider>
  );
};

AddDisciplineTemplatesProvider.displayName = "AddDisciplineTemplatesProvider";
