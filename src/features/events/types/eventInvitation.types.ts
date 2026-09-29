// Convite/solicitação de entrada em evento. Sem campo `status`: a
// existência do registro É o estado "pendente" — é apagado ao ser
// aceito/recusado/cancelado/expirar, nunca fica como histórico navegável.
export type EventInvitationType = "entry_request" | "entry_invite";

export interface CompactInvitationUser {
  id: string;
  name: string;
  avatar: string | null;
}

export interface EventInvitation {
  id: string;
  eventId: string;
  type: EventInvitationType;
  // entry_request: quem solicitou entrar. entry_invite: quem convidou (organizador).
  requesterId: string;
  requester: CompactInvitationUser | null;
  // entry_request: null — qualquer organizador atual do evento pode responder.
  // entry_invite: obrigatório, é o usuário convidado.
  targetId: string | null;
  target: CompactInvitationUser | null;
  createdAt: string;
  expiresAt: string;
}

// Resultado de POST .../entry-request: se o evento não exige aprovação
// (registration.requireApproval === false), o usuário entra na hora e
// nenhum EventInvitation chega a ser criado.
export type CreateEntryRequestResult =
  | { joined: true }
  | { joined: false; invitation: EventInvitation };
