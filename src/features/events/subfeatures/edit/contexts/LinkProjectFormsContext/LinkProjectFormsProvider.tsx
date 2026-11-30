import React, { useCallback, useMemo, useState } from "react";
import { LinkProjectFormsContext } from "./LinkProjectFormsContext";
import { LinkProjectFormsContextValue, LinkProjectFormsProviderProps } from "./types";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

export const LinkProjectFormsProvider: React.FC<LinkProjectFormsProviderProps> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [project, setProject] = useState<EditProjectItem | null>(null);

  const open = useCallback((p: EditProjectItem) => {
    setProject(p);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<LinkProjectFormsContextValue>(
    () => ({ isOpen, project, open, close }),
    [isOpen, project, open, close],
  );

  return (
    <LinkProjectFormsContext.Provider value={value}>
      {children}
    </LinkProjectFormsContext.Provider>
  );
};

LinkProjectFormsProvider.displayName = "LinkProjectFormsProvider";
