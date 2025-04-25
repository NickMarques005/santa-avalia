import { NavigationLinkStructure } from "../../types/components/LinkTypes";

const authenticationPageLinks = {
    SIGNIN_LINK: "auth/entrar",
    SIGNUP_LINK: "auth/criar-conta",
    ROLE_LINK: "auth/quem-é-você",
}

const authenticationNavigationLinks: NavigationLinkStructure[] = [
    {
        label: "Entrar",
        href: authenticationPageLinks.SIGNIN_LINK,
        variant: "dark-link"
    },
    {
        label: "Criar Conta",
        href: authenticationPageLinks.SIGNUP_LINK,
        variant: "white-link",
        toggleVariant: "",
        isToggle: true
    }
]

export default { authenticationNavigationLinks, authenticationPageLinks }