import { ReactNode } from "react";
import { useAuth } from "@/app/contexts/global/auth/AuthContext";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import { SignOutContext } from "./SignOutContext";
import { ImExit } from "react-icons/im";

export const SignOutProvider = ({ children }: { children: ReactNode }) => {
  const { logoutUser } = useAuth();
  const { hardNavigateToSignIn } = useAuthAppNavigation();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const performLogout = async () => {
    try {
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
