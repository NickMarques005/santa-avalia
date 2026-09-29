import React, { useCallback } from "react";
import { useCollaboration } from "@/shared/hooks/collaboration/useCollaboration";
import { SettingsCollaborationContext } from "./SettingsCollaborationContext";
import {
  SettingsCollaborationProviderProps,
  SettingsSectionId,
  SettingsTargetType,
} from "./types";

const SETTINGS_SECTION_TARGET_TYPE: SettingsTargetType = "settings-section";

// Sinal efêmero de "quem está em qual seção de Configurações agora" — casca
// fina sobre o núcleo genérico de colaboração (domain "settings"), mesmo
// padrão de SessionsEditingPresenceProvider. Só existe granularidade de
// objeto (seção) aqui, nunca de campo — ver types.ts.
export const SettingsCollaborationProvider: React.FC<SettingsCollaborationProviderProps> = ({
  children,
  eventId,
}) => {
  const { entriesByObject, otherActiveActors, isSelfActive, announceStart, announceStop } =
    useCollaboration<SettingsTargetType>(eventId, "settings");

  const announceSectionStart = useCallback(
    (sectionId: SettingsSectionId) => announceStart(SETTINGS_SECTION_TARGET_TYPE, sectionId),
    [announceStart],
  );

  const announceSectionStop = useCallback(
    (sectionId: SettingsSectionId) => announceStop(sectionId),
    [announceStop],
  );

  return (
    <SettingsCollaborationContext.Provider
      value={{
        entriesBySection: entriesByObject,
        otherActiveActors,
        isSelfActive,
        announceSectionStart,
        announceSectionStop,
      }}
    >
      {children}
    </SettingsCollaborationContext.Provider>
  );
};

SettingsCollaborationProvider.displayName = "SettingsCollaborationProvider";
