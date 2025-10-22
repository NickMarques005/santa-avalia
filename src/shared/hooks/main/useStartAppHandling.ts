import { useUser } from "@/app/contexts/global/user/UserContext";
import { useAppNavigation } from "../navigation/nav-types/useAppNavigation";
import { useAuthAppNavigation } from "../navigation/nav-types/useAuthAppNavigation";

export const useStartAppHandling = () => {
  const { user, verifySessionUser } = useUser();
  const { hardNavigateToDesktop } = useAppNavigation();
  const { hardNavigateToSignUp } = useAuthAppNavigation();

  const handleStartApp = async () => {
    try {
      console.log(user);
      if (!user) {
        // Se o usuário não estiver logado será redirecionado para cadastro
        hardNavigateToSignUp();
        return;
      }

      await verifySessionUser();
      hardNavigateToDesktop(); // Navegar para área de Desktop do usuário
    } catch (err) {
      console.error("Erro ao logar (inicializar app): ", err);
    }
  };

  return {
    handleStartApp,
  };
};
