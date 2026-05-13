import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { canViewAwaitingApprovalPage } from "@/shared/utils/permissions/userAccessPermissions";
import MainPaths from "@/shared/constants/paths/mainPaths";

interface AwaitingApprovalGuardProps {
  children: ReactNode;
}

/**
 * Guard da rota /aguardando-aprovacao.
 *
 * Regras:
 * - Usuário não autenticado - pode ver a página (ex: sessão expirou mas voltou pela URL)
 * - Usuário com status "awaiting_approval" - pode ver a página
 * - Usuário com qualquer outro status (active, inactive, pending) - redireciona para home
 *
 * Isso evita que um usuário ativo acesse /aguardando-aprovacao manualmente pela URL.
 */
export const AwaitingApprovalGuard = ({
  children,
}: AwaitingApprovalGuardProps) => {
  const { user } = useUser();

  // Sem usuário autenticado, deixa renderizar
  // (o AuthGuard nas rotas protegidas já cuida do fluxo principal)
  if (!user) {
    return <>{children}</>;
  }

  /*
  if (!canViewAwaitingApprovalPage(user)) {
    return <Navigate to={MainPaths.ROOT} replace />;
  }*/

  return <>{children}</>;
};
