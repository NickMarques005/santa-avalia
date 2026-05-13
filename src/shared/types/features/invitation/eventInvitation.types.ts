/**
 * Tipos de convite de evento
 */
export type EventInvitationType =
  | "entry_request" // Usuário solicitando entrar no evento
  | "entry_invite"; // Organizador convidando usuário para o evento

export type EventInvitationStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "expired";

/**
 * Convite/Solicitação de entrada em evento (simplificado)
 */
export interface EventInvitation {
  id: string;
  eventId: string;
  type: EventInvitationType;
  status: EventInvitationStatus;

  // Quem está fazendo a ação
  requesterId: string; // ID de quem solicita entrar OU quem está convidando

  // Quem vai receber a notificação/decisão
  targetId: string; // ID do organizador (entry_request) OU usuário convidado (entry_invite)

  // Metadados
  createdAt: Date;
  expiresAt: Date; // Sempre tem expiração (ex: 7 dias)
  respondedAt?: Date;
}

export interface EventInvitationStats {
  total: number;
  pending: number;
  accepted: number;
  rejected: number;
  expired: number;
}
