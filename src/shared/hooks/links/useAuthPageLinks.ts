import { useAuthNavigation } from "@/shared/hooks/navigation/nav-types/useAuthNavigation";
import { NavigationLinkStructure } from "../../types/components/link";

export const useAuthPageLinks = () => {

    const { navigateToSignUp, navigateToSignIn } = useAuthNavigation();

    const authenticationNavigationLinks: NavigationLinkStructure[] = [
        {
            label: "Entrar",
            navigateTo: navigateToSignIn,
            variant: "dark"
        },
        {
            label: "Criar Conta",
            navigateTo: navigateToSignUp,
            variant: "white",
            toggleVariant: "",
            isToggle: true
        }
    ]
    
    return authenticationNavigationLinks;
}

