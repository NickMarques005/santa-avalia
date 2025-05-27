import { useAuthNavigation } from "@/hooks/navigation/nav-types/useAuthNavigation";
import { NavigationLinkStructure } from "../../types/components/LinkTypes";

export const useAuthPageLinks = () => {

    const { navigateToSignUp, navigateToSignIn } = useAuthNavigation();

    const authenticationNavigationLinks: NavigationLinkStructure[] = [
        {
            label: "Entrar",
            navigateTo: navigateToSignIn,
            variant: "dark-link"
        },
        {
            label: "Criar Conta",
            navigateTo: navigateToSignUp,
            variant: "white-link",
            toggleVariant: "",
            isToggle: true
        }
    ]
    
    return authenticationNavigationLinks;
}

