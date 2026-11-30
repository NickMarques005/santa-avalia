import React from "react";
import { useCollaboration } from "@/shared/hooks/collaboration/useCollaboration";
import { MembersCollaborationContext } from "./MembersCollaborationContext";
import {
  MembersCollaborationProviderProps,
  MembersTargetType,
} from "./types";

// Sinal efêmero de "quem está mexendo em quê agora" no domínio "members" —
// casca fina sobre o núcleo genérico de colaboração (domain "members"),
// mesmo padrão de SessionsEditingPresenceProvider. Montado independentemente
// por EditEventMembersPage e EditEventInvitationsPage (cada página tem seu
// próprio ciclo de vida de tela).
export const MembersCollaborationProvider: React.FC<MembersCollaborationProviderProps> = ({
  children,
  eventId,
}) => {
  const { entriesByObject, otherActiveActors, isSelfActive, announceStart, announceStop } =
    useCollaboration<MembersTargetType>(eventId, "members");

  return (
    <MembersCollaborationContext.Provider
      value={{
        entriesByTarget: entriesByObject,
        otherActiveActors,
        isSelfActive,
        announceStart,
        announceStop,
      }}
    >
      {children}
    </MembersCollaborationContext.Provider>
  );
};

MembersCollaborationProvider.displayName = "MembersCollaborationProvider";
