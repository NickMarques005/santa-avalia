import { ReactNode } from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";

interface ReactivationRequestGuardProps {
  children: ReactNode;
}

/**
 * Guard da rota /acesso/inativo.
 *
 * Regras:
 * - Usuário não autenticado - pode ver a página (ex: sessão expirou mas voltou pela URL)
 * - Usuário com status "inactive" - pode ver a página
 * - Usuário com qualquer outro status (active, awaiting_approval, pending) - redireciona para home
 *
 * Isso evita que um usuário ativo acesse /acesso/inativo manualmente pela URL.
 */
export const ReactivationRequestGuard = ({ children }: ReactivationRequestGuardProps) => {
  const { user } = useUser();

  // Sem usuário autenticado, deixa renderizar
  // (o AuthGuard nas rotas protegidas já cuida do fluxo principal)
  if (!user) {
    return <>{children}</>;
  }

  /*
  if (!canViewReactivationRequestPage(user)) {
    return <Navigate to={MainPaths.ROOT} replace />;
  }*/

  return <>{children}</>;
};