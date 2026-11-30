import React from "react";
import type {
  CollaborationActor,
  CollaborationEntry,
} from "@/shared/types/collaboration/collaboration.types";

// Domínio "members" — compartilhado por EditEventMembersPage e
// EditEventInvitationsPage (nunca montadas ao mesmo tempo, rotas distintas,
// então a presence "atravessa" naturalmente de uma pra outra). Diferente de
// Sessões, aqui não existe edição de campo/formulário: mudanças de função e
// aceite/rejeição de convite são ações one-shot via dropdown, cada uma já
// protegida por diálogo de confirmação + toast. Por isso não há
// `TField`/RemoteEditIndicator neste domínio — só presence de página
// (useCollaborationPageView, ver EventMembersPageHeader/EditEventInvitationsPage)
// e, opcionalmente, presence de objeto enquanto o menu de ações de uma linha
// está aberto.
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
