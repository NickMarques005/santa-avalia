import { NavigationLinkStructure } from "../../types/components/LinkTypes";

const mainPageLinks = {
    MAIN_LINK: "/",
    EVENT_LINK: "eventos",
    HELP_LINK: "ajuda",
    ABOUT_LINK: "sobre"
}

const mainNavigationLinks: NavigationLinkStructure[] = [
    {
        label: "Eventos",
        href: mainPageLinks.EVENT_LINK,
        variant: "light-link"
    },
    {
        label: "Ajuda",
        href: mainPageLinks.HELP_LINK,
        variant: "light-link"
    },
    {
        label: "Sobre",
        href: mainPageLinks.ABOUT_LINK,
        variant: "light-link"
    }
]

export default { mainNavigationLinks, mainPageLinks };