import React from "react";
import type {
  CollaborationActor,
  CollaborationEntry,
} from "@/shared/types/collaboration/collaboration.types";

// Domínio "members", compartilhado por EditEventMembersPage e EditEventInvitationsPage (rotas distintas,
// então a presença passa de uma para a outra). Não há edição de campo: mudar função e aceitar/rejeitar
// convite são ações únicas com confirmação + toast. Por isso não existe `TField`/RemoteEditIndicator aqui,
// só presença de página (useCollaborationPageView) e, opcional, de objeto com o menu de uma linha aberto.
export type MembersTargetType = "member-action" | "invitation-action";

// Alias sobre o tipo genérico — mesmo padrão de SessionEditingEntry.
export type MembersCollaborationEntry = CollaborationEntry<MembersTargetType>;

export interface MembersCollaborationContextValue {
  // Entradas de outros usuários agrupadas por objectId (memberId ou
  // invitationId) — nunca inclui o próprio usuário (filtrado em
  // useCollaboration).
  entriesByTarget: Map<string, MembersCollaborationEntry[]>;
  // Outros usuários (exclui o autor) com pelo menos 1 entry ativa no domínio
  // "members" agora.
  otherActiveActors: CollaborationActor[];
  // O próprio usuário atual tem pelo menos 1 entry ativa no domínio agora.
  isSelfActive: boolean;
  announceStart: (targetType: MembersTargetType, targetId: string) => void;
  announceStop: (targetId: string) => void;
}

export interface MembersCollaborationProviderProps {
  children: React.ReactNode;
  eventId: string | null;
}
