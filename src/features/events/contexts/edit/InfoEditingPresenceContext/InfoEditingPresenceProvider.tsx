import React from "react";
import { useCollaboration } from "@/shared/hooks/collaboration/useCollaboration";
import { InfoEditingPresenceContext } from "./InfoEditingPresenceContext";
import {
  InfoField,
  InfoEditingPresenceProviderProps,
  InfoTargetType,
} from "./types";

// Sinal efêmero de "alguém está com o painel de Informações aberto agora"
// (e em qual aba) — casca fina sobre o núcleo genérico de colaboração
// (domain "info"). Montado em EditEventProviderGroup (não na página, como em
// Sessões) porque EventInfoEditFloatingPanel é renderizado por
// CurrentEventEditPanelsGroup, irmão da página roteada, não descendente dela
// — o provider precisa cobrir os dois.
export const InfoEditingPresenceProvider: React.FC<InfoEditingPresenceProviderProps> = ({
  children,
  eventId,
}) => {
  const { entriesByObject, otherActiveActors, isSelfActive, announceStart, announceStop } =
    useCollaboration<InfoTargetType, InfoField>(eventId, "info");

  return (
    <InfoEditingPresenceContext.Provider
      value={{
        entriesByTarget: entriesByObject,
        otherActiveActors,
        isSelfActive,
        announceStart,
        announceStop,
      }}
    >
      {children}
    </InfoEditingPresenceContext.Provider>
  );
};

InfoEditingPresenceProvider.displayName = "InfoEditingPresenceProvider";
