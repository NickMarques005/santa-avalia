import { useUser } from "@/app/providers/user/UserProvider";
import { useAppNavigation } from "../navigation/nav-types/useAppNavigation"
import { useAuthNavigation } from "../navigation/nav-types/useAuthNavigation";


export const useStartAppHandling = () => {
    const { user, verifySessionUser } = useUser();
    const { hardNavigateToDesktop } = useAppNavigation();
    const { hardNavigateToSignUp } = useAuthNavigation();

    const handleStartApp = () => {
        console.log(user);
        if(!user)
        {   // Se o usuário não estiver logado será redirecionado para cadastro
            hardNavigateToSignUp();
            return;
        }

        hardNavigateToDesktop(verifySessionUser());    // Navegar para área de Desktop do usuário
    }

    return {
        handleStartApp
    }
}