import { AppUser, AppUserStatus } from "@/features/user/types/user.types";
import { UserRole } from "@/shared/types/auth/userRole.types";
import ErrorPaths from "@/shared/constants/paths/errorPaths";
import AccessPaths from "@/shared/constants/paths/accessPaths";

/**
 * Domínios cujos usuários recebem aprovação automática de acesso.
 * Funcionários da instituição nunca precisam de aprovação manual.
 */
const AUTO_APPROVED_DOMAINS = ["unisanta.br"];

/**
 * Roles que nunca precisam de aprovação manual de acesso.
 * Admins e gerentes são sempre provisionados diretamente com status active.
 */
const AUTO_APPROVED_ROLES: UserRole[] = ["administrador", "gerente"];

/**
 * URL base do app de autenticação, vinda do ambiente.
 * Ex: https://santa-avalia.web.app
 */
const AUTH_APP_URL = import.meta.env.VITE_SANTA_AVALIA_AUTH_APP_URL as string;

/**
 * Verifica se um e-mail pertence a um domínio com aprovação automática.
 */
export const isAutoApprovedEmail = (email: string): boolean => {
  const domain = email.split("@")[1]?.toLowerCase();
  return AUTO_APPROVED_DOMAINS.includes(domain ?? "");
};

/**
 * Verifica se um role tem aprovação automática de acesso.
 */
export const isAutoApprovedRole = (role: UserRole): boolean => {
  return AUTO_APPROVED_ROLES.includes(role);
};

/**
 * Verifica se um usuário precisa passar pela etapa de aprovação de acesso.
 * Retorna true se o usuário é externo (domínio não auto-aprovado) e tem role de avaliador.
 */
export const requiresAccessApproval = (user: AppUser): boolean => {
  if (isAutoApprovedRole(user.role)) return false;
  if (isAutoApprovedEmail(user.email)) return false;
  return true;
};

/**
 * Resultado da verificação de acesso do usuário.
 *
 * - allowed: true → usuário pode acessar a rota normalmente.
 * - allowed: false, external: false → redirecionar internamente via <Navigate>.
 * - allowed: false, external: true → redirecionar externamente via window.location.href.
 */
export type UserAccessResult =
  | { allowed: true }
  | { allowed: false; redirectTo: string; external: false }
  | { allowed: false; redirectTo: string; external: true };

/**
 * Regra de negócio central de acesso do usuário.
 *
 * Ordem de verificação:
 * 1. Sem usuário → redireciona para login (tratado pelo AuthGuard, não aqui)
 * 2. Status pending → redireciona para o app de autenticação (externo)
 * 3. Status awaiting_approval → página interna de aguardando aprovação
 * 4. Status inactive → erro interno: não autorizado
 * 5. Status active → acesso permitido
 *
 * Use essa função como fonte única da verdade para decidir o que fazer com o usuário
 * em qualquer guard ou rota protegida.
 */
export const resolveUserAccess = (user: AppUser): UserAccessResult => {
  const status: AppUserStatus = user.status;

  switch (status) {
    case "pending":
      return {
        allowed: false,
        redirectTo: `${AUTH_APP_URL}/verificar-conta`,
        external: true,
      };

    case "awaiting_approval":
      return {
        allowed: false,
        redirectTo: AccessPaths.AWAITING_APPROVAL,
        external: false,
      };

    case "inactive":
      return {
        allowed: false,
        redirectTo: ErrorPaths.ERROR_NOT_AUTHORIZED,
        external: false,
      };

    case "active":
      return { allowed: true };

    default:
      return {
        allowed: false,
        redirectTo: AccessPaths.INACTIVE_USER,
        external: false,
      };
  }
};

/**
 * Verifica se o usuário pode acessar a página de aguardando aprovação.
 * Usuários ativos não devem conseguir acessar essa rota — seriam redirecionados para home.
 * Apenas usuários com status awaiting_approval têm acesso legítimo a ela.
 */
export const canViewAwaitingApprovalPage = (user: AppUser | null): boolean => {
  if (!user) return false;
  return user.status === "awaiting_approval";
};

export const canViewInactiveUserPage = (user: AppUser | null): boolean => {
  if(!user) return false;
  return user.status === "inactive";
}
