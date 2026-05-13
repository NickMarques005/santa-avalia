import { useEffect, useRef } from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";
import WaitPage from "@/features/wait/pages/WaitPage";
import { Outlet } from "react-router-dom";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import AuthSessionHandler from "@/app/router/route-components/AuthSessionHandler";
import { useUserRouteVerification } from "@/app/contexts/global/user/UserRouteVerificationContext";

const ROLE_STEP_DELAY: Record<string, number> = {
  admin: 2500,
  default: 800,
};

const AppAuthorizationShell = () => {
  const { user, userInitialized } = useUser();
  const { hardNavigateToSignIn } = useAuthAppNavigation();
  const { status, startVerification, transitionTo, finishVerification } =
    useUserRouteVerification();

  const hasRun = useRef(false);

  useEffect(() => {
    // Aguarda o UserProvider terminar a inicialização antes de orquestrar as etapas
    if (!userInitialized || hasRun.current) return;
    hasRun.current = true;

    const run = async () => {
      // Etapa 1 — sessão sendo verificada
      startVerification("default", "Iniciando sessão");

      if (!user) {
        hardNavigateToSignIn();
        return;
      }

      const isAdmin = user.role === "administrador";

      // Etapa 2 — cargo identificado, adapta a UI
      if (isAdmin) {
        transitionTo("admin", "Validando acesso administrativo");
      } else {
        transitionTo("default", "Verificando permissões");
      }

      await delay(ROLE_STEP_DELAY[isAdmin ? "admin" : "default"]);

      // Etapa 3 — libera a rota
      finishVerification();
    };

    run();
  }, [userInitialized]);

  if (status !== "done") {
    return <WaitPage />;
  }

  return (
    <>
      <AuthSessionHandler />
      <Outlet />
    </>
  );
};

const delay = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));

export default AppAuthorizationShell;
