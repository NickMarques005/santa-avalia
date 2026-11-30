import React from "react";
import { useCollaboration } from "@/shared/hooks/collaboration/useCollaboration";
import { SessionsEditingPresenceContext } from "./SessionsEditingPresenceContext";
import {
  SessionField,
  SessionsEditingPresenceProviderProps,
  SessionTargetType,
} from "./types";

// Sinal efêmero de "quem está mexendo em quê agora" durante o modo edição de
// Sessões (drag de um vínculo, edição de título/descrição/informações) —
// casca fina sobre o núcleo genérico de colaboração (domain "sessions").
export const SessionsEditingPresenceProvider: React.FC<SessionsEditingPresenceProviderProps> = ({
  children,
  eventId,
}) => {
  const { entriesByObject, otherActiveActors, isSelfActive, announceStart, announceStop } =
    useCollaboration<SessionTargetType, SessionField>(eventId, "sessions");

  return (
    <SessionsEditingPresenceContext.Provider
      value={{
        entriesByTarget: entriesByObject,
        otherActiveActors,
        isSelfActive,
        announceStart,
        announceStop,
      }}
    >
      {children}
    </SessionsEditingPresenceContext.Provider>
  );
};

SessionsEditingPresenceProvider.displayName = "SessionsEditingPresenceProvider";
