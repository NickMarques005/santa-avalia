import { useContext } from "react";
import { ResourcesCollaborationContext } from "./ResourcesCollaborationContext";

export const useResourcesCollaboration = () => {
  const context = useContext(ResourcesCollaborationContext);
  if (!context) {
    throw new Error(
      "useResourcesCollaboration deve ser usado dentro de ResourcesCollaborationProvider",
    );
  }
  return context;
};
