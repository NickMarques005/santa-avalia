import { NavigationLinkStructure } from "../../types/components/LinkTypes";
import AuthPaths from "../paths/authPaths";

const authenticationNavigationLinks: NavigationLinkStructure[] = [
    {
        label: "Entrar",
        href: AuthPaths.SIGNIN,
        variant: "dark-link"
    },
    {
        label: "Criar Conta",
        href: AuthPaths.SIGNUP,
        variant: "white-link",
        toggleVariant: "",
        isToggle: true
    }
]

export default authenticationNavigationLinks;