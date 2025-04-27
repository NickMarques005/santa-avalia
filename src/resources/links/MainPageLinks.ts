import { NavigationLinkStructure } from "@/types/components/LinkTypes";
import MainPaths from "../paths/mainPaths";

const mainNavigationLinks: NavigationLinkStructure[] = [
    {
        label: "Eventos",
        href: MainPaths.EVENTS,
        variant: "light-link"
    },
    {
        label: "Ajuda",
        href: MainPaths.HELP,
        variant: "light-link"
    },
    {
        label: "Sobre",
        href: MainPaths.ABOUT,
        variant: "light-link"
    }
]

export default mainNavigationLinks;