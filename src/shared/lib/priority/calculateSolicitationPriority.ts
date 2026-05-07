import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";

type Priority = UserInvitationData["priority"];

/**
 * Calcula a prioridade de uma solicitação automaticamente.
 *
 * Regras de negócio (ordem de precedência):
 *  1. URGENTE — validação de conta com expiresAt < 48h, ou qualquer solicitação expirando em < 24h
 *  2. ALTA    — mudança de cargo (impacta permissões diretamente) ou validação sem prazo crítico
 *  3. MÉDIA   — entrada em equipe/comissão (operacional)
 *  4. BAIXA   — permissões adicionais (extensão de acesso, menor risco)
 */
export function calculateInvitationPriority(
  invitation: Pick<UserInvitationData, "type" | "expiresAt">,
): Priority {
  const now = Date.now();
  const hoursUntilExpiry = invitation.expiresAt
    ? (new Date(invitation.expiresAt).getTime() - now) / (1000 * 60 * 60)
    : null;

  // Expiração crítica sobrepõe tudo
  if (hoursUntilExpiry !== null && hoursUntilExpiry <= 48) {
    return "urgent";
  }

  switch (invitation.type) {
    case "role_change_request":
      return "high";
    case "account_validation":
      return "high";
    case "team_join_request":
      return "medium";
    case "permission_request":
      return "low";
    default:
      return "low";
  }
}