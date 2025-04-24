import { NavigationLinkStructure } from "../../types/components/LinkTypes";

const mainNavigationLinks: NavigationLinkStructure[] = [
    {
        label: "Eventos",
        href: 'eventos',
        variant: "light-link"
    },
    {
        label: "Ajuda",
        href: 'ajuda',
        variant: "light-link"
    },
    {
        label: "Sobre",
        href: 'sobre',
        variant: "light-link"
    }
]

const authenticationLinks: NavigationLinkStructure[] = [
    {
        label: "Entrar",
        href: 'entrar',
        variant: "dark-link"
    },
    {
        label: "Criar Conta",
        href: 'criar-conta',
        variant: "white-link",
        toggleVariant: "",
        isToggle: true
    }
]

export default { mainNavigationLinks, authenticationLinks };