export type UserInvitationType =
  | "role_change_request" // Usuário solicitando mudança de cargo
  | "account_validation" // Conta pendente de validação
  | "team_join_request" // Solicitação para entrar em equipe
  | "permission_request"; // Solicitação de permissões adicionais

export type UserInvitationStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "expired";

export type UserInvitationPriority = "low" | "medium" | "high" | "urgent";

export interface UserInvitationData {
  id: string;
  type: UserInvitationType;
  status: UserInvitationStatus;
  priority: UserInvitationPriority;

  // Informações do solicitante
  requester: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    currentRole?: string;
  };

  // Detalhes da solicitação
  title: string;
  message: string;
  requestedRole?: string; // Para role_change_request
  requestedTeam?: string; // Para team_join_request
  requestedPermissions?: string[]; // Para permission_request

  // Metadados
  createdAt: Date;
  expiresAt?: Date;
  reviewedAt?: Date;
  reviewedBy?: {
    id: string;
    name: string;
  };

  // Informações adicionais
  rejectionReason?: string;
  attachments?: string[];
  metadata?: Record<string, any>;
}

export interface UserInvitationStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  urgent: number;
}
