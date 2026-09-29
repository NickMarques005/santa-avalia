import { useContext } from "react";
import { ResourceBreadcrumbLabelsContext } from "./ResourceBreadcrumbLabelsContext";

export const useResourceBreadcrumbLabels = () => {
  const context = useContext(ResourceBreadcrumbLabelsContext);
  if (!context) {
    throw new Error(
      "useResourceBreadcrumbLabels deve ser usado dentro de ResourceBreadcrumbLabelsProvider",
    );
  }
  return context;
};
