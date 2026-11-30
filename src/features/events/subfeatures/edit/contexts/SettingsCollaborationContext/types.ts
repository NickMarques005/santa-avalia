import React from "react";
import type {
  CollaborationActor,
  CollaborationEntry,
} from "@/shared/types/collaboration/collaboration.types";
import type { SettingsViewType } from "@/features/events/subfeatures/edit/types/settings.view.types";

// Único TargetType do domínio "settings": cada seção do formulário
// (Exibição, Avaliação, Cargos...) é o "objeto" de colaboração — não há
// campo individual anunciado (RDN §1/§4: EventSettings é salvo como um único
// PATCH via SettingsSaveFooter, não campo a campo como Sessões, então
// indicador por campo em dezenas de controles seria ruído, não sinal).
export type SettingsTargetType = "settings-section";

export type SettingsSectionEntry = CollaborationEntry<SettingsTargetType>;

// Chave de seção real — exclui "groups", que é a grade de navegação em si
// (SettingsGroupSection), não uma seção editável do formulário.
export type SettingsSectionId = Exclude<SettingsViewType, "groups">;

export interface SettingsCollaborationContextValue {
  // Entradas de outros usuários agrupadas por seção (objectId = chave da
  // seção, ex: "display", "evaluation") — nunca inclui o próprio usuário
  // (filtrado em useCollaboration). Alimenta o ObjectPresenceBadge sobre
  // cada card em SettingsGroupSection.
  entriesBySection: Map<string, SettingsSectionEntry[]>;
  // Outros usuários (exclui o autor) com pelo menos 1 entry ativa em
  // Configurações agora (qualquer seção) — junto com isSelfActive, cobre o
  // caso de alguém já estar dentro de uma seção específica somado à simples
  // presença de página (ver useCollaborationPageView, chamado à parte em
  // EventEditSettingsInnerContent/EventLiveSettingsInnerContent, ambos com o
  // mesmo domínio "settings").
  otherActiveActors: CollaborationActor[];
  isSelfActive: boolean;
  announceSectionStart: (sectionId: SettingsSectionId) => void;
  announceSectionStop: (sectionId: SettingsSectionId) => void;
}

export interface SettingsCollaborationProviderProps {
  children: React.ReactNode;
  eventId: string | null;
}
