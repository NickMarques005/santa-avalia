import { ReactNode } from "react";
import { useAuth } from "@/app/contexts/global/auth/AuthContext";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import { unregisterStoredPushDevice } from "@/features/notifications/services/push/pushRegistration.service";
import { SignOutContext } from "./SignOutContext";
import { ImExit } from "react-icons/im";

export const SignOutProvider = ({ children }: { children: ReactNode }) => {
  const { logoutUser } = useAuth();
  const { hardNavigateToSignIn } = useAuthAppNavigation();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const performLogout = async () => {
    try {
      // Remove este navegador do Web Push ANTES de encerrar a sessão (a chamada precisa dela) —
      // senão o próximo usuário deste navegador receberia os pushes de quem saiu. Best-effort com
      // teto de 3s: sair nunca pode ficar preso por causa de push.
      await Promise.race([
        unregisterStoredPushDevice(),
        new Promise<void>((resolve) => setTimeout(resolve, 3000)),
      ]);

      await logoutUser(() => {
        hardNavigateToSignIn();
      });
    } catch (err) {
      console.error("Houve um erro ao deslogar: ", err);
    }
  };

  const handleLogout = () => {
    confirmAndRun(performLogout, {
      title: "Deseja sair?",
      description: "Você precisará entrar novamente para acessar sua conta.",
      confirmText: "Sair",
      cancelText: "Cancelar",
      danger: true,
      icon: ImExit,
    });
  };

  return (
    <SignOutContext.Provider value={{ handleLogout, confirmationProps }}>
      {children}
    </SignOutContext.Provider>
  );
};
