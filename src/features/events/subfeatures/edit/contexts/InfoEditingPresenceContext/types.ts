import React from "react";
import type {
  CollaborationActor,
  CollaborationEntry,
} from "@/shared/types/collaboration/collaboration.types";
import type { EditEventInfoTabType } from "@/features/events/subfeatures/edit/components/EventInfoEditFloatingPanel/constants/editEventInfoTab.options";

export type InfoTargetType = "event-info";

// Diferente de Sessões (click-to-edit por campo), Informações edita tudo via
// EventInfoEditFloatingPanel — a granularidade de campo aqui é a ABA ativa
// do painel (basic/period/location), não um input individual. Reaproveita o
// union já existente em vez de duplicá-lo.
export type InfoField = EditEventInfoTabType;

// Alias sobre o tipo genérico — mesma convenção de SessionEditingEntry.
export type InfoEditingEntry = CollaborationEntry<InfoTargetType, InfoField>;

// Objeto único deste domínio: não existem múltiplas "entidades de info" como
// há sessões/projetos — objectId fixo, análogo ao "page" de
// useCollaborationPageView (nunca colide com um id real de entidade).
export const INFO_PANEL_OBJECT_ID = "info-panel";

export interface InfoEditingPresenceContextValue {
  // Mantido como Map (mesmo shape de useCollaboration.entriesByObject) para
  // consistência com os demais domínios, ainda que só exista 1 chave possível
  // aqui (INFO_PANEL_OBJECT_ID).
  entriesByTarget: Map<string, InfoEditingEntry[]>;
  // Outros usuários (exclui o autor) com o painel de Informações aberto agora.
  otherActiveActors: CollaborationActor[];
  // O próprio usuário atual tem o painel de Informações aberto agora.
  isSelfActive: boolean;
  announceStart: (
    targetType: InfoTargetType,
    targetId: string,
    field?: InfoField,
  ) => void;
  announceStop: (targetId: string) => void;
}

export interface InfoEditingPresenceProviderProps {
  children: React.ReactNode;
  eventId: string | null;
}
