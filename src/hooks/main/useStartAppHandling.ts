import { useUser } from "@/providers/user/UserProvider";
import { useAppNavigation } from "../navigation/useAppNavigation"
import { useAuthNavigation } from "../navigation/useAuthNavigation";


export const useStartAppHandling = () => {
    const { user } = useUser();
    const { navigateToDesktop } = useAppNavigation();
    const { navigateToSignUp } = useAuthNavigation();

    const handleStartApp = () => {
        if(!user)
        {   // Se o usuário não estiver logado será redirecionado para cadastro
            navigateToSignUp();
        }

        navigateToDesktop();    // Navegar para área de Desktop do usuário
    }

    return {
        handleStartApp
    }
}