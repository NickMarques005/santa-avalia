import React, { useCallback, useMemo, useState } from "react";
import { ResourceBreadcrumbLabelsContext } from "./ResourceBreadcrumbLabelsContext";
import {
  ResourceBreadcrumbLabelsContextValue,
  ResourceBreadcrumbLabelsProviderProps,
} from "./types";

export const ResourceBreadcrumbLabelsProvider: React.FC<
  ResourceBreadcrumbLabelsProviderProps
> = ({ children }) => {
  const [labels, setLabels] = useState<Record<string, string>>({});

  const setLabel = useCallback((id: string, name: string) => {
    setLabels((prev) => (prev[id] === name ? prev : { ...prev, [id]: name }));
  }, []);

  const value = useMemo<ResourceBreadcrumbLabelsContextValue>(
    () => ({ labels, setLabel }),
    [labels, setLabel],
  );

  return (
    <ResourceBreadcrumbLabelsContext.Provider value={value}>
      {children}
    </ResourceBreadcrumbLabelsContext.Provider>
  );
};

ResourceBreadcrumbLabelsProvider.displayName = "ResourceBreadcrumbLabelsProvider";
