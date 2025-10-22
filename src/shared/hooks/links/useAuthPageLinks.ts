import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";
import { NavigationLinkStructure } from "../../types/components/link.types";

export const useAuthPageLinks = () => {

    const { hardNavigateToSignUp, hardNavigateToSignIn } = useAuthAppNavigation();

    const authenticationNavigationLinks: NavigationLinkStructure[] = [
        {
            label: "Entrar",
            navigateTo: hardNavigateToSignIn,
            variant: "filled-black"
        },
        {
            label: "Criar Conta",
            navigateTo: hardNavigateToSignUp,
            variant: "outlined-red",
            toggleVariant: "",
        }
    ]

    return authenticationNavigationLinks;
}

