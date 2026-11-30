import { AppUser } from "@/features/user/types/user.types";
import ErrorPaths from "@/shared/constants/paths/errorPaths";
import AccessPaths from "@/shared/constants/paths/accessPaths";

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
 * Regra central de acesso pelo status da conta (fonte única para guards e rotas protegidas):
 * awaiting_approval → página de aguardando aprovação; active → liberado; qualquer outro → não autorizado.
 */
export const resolveUserAccess = (user: AppUser): UserAccessResult => {
  switch (user.status) {
    case "awaiting_approval":
      return { allowed: false, redirectTo: AccessPaths.AWAITING_APPROVAL, external: false };
    case "active":
      return { allowed: true };
    default:
      return { allowed: false, redirectTo: ErrorPaths.ERROR_NOT_AUTHORIZED, external: false };
  }
};
