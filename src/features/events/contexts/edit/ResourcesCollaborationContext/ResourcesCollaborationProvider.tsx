import React from "react";
import { useCollaboration } from "@/shared/hooks/collaboration/useCollaboration";
import { ResourcesCollaborationContext } from "./ResourcesCollaborationContext";
import {
  ResourceField,
  ResourcesCollaborationProviderProps,
  ResourceTargetType,
} from "./types";

// Sinal efêmero de "quem está com qual projeto/disciplina/form aberto agora"
// no modo edição de Recursos — casca fina sobre o núcleo genérico de
// colaboração (domain "resources"), mesmo padrão de
// SessionsEditingPresenceProvider.
export const ResourcesCollaborationProvider: React.FC<
  ResourcesCollaborationProviderProps
> = ({ children, eventId }) => {
  const { entriesByObject, otherActiveActors, isSelfActive, announceStart, announceStop } =
    useCollaboration<ResourceTargetType, ResourceField>(eventId, "resources");

  return (
    <ResourcesCollaborationContext.Provider
      value={{
        entriesByObject,
        otherActiveActors,
        isSelfActive,
        announceStart,
        announceStop,
      }}
    >
      {children}
    </ResourcesCollaborationContext.Provider>
  );
};

ResourcesCollaborationProvider.displayName = "ResourcesCollaborationProvider";
