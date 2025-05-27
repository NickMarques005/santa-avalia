import { useMainNavigation } from "@/hooks/navigation/nav-types/useMainNavigation";
import { NavigationLinkStructure } from "@/types/components/LinkTypes";

export const useMainPageLinks = () => {
    const { 
        navigateToEvents,
        navigateToHelp,
        navigateToAbout
    } = useMainNavigation();

    const mainNavigationLinks: NavigationLinkStructure[] = [
        {
            label: "Eventos",
            navigateTo: () => navigateToEvents(),
            variant: "light-link"
        },
        {
            label: "Ajuda",
            navigateTo: () => navigateToHelp(),
            variant: "light-link"
        },
        {
            label: "Sobre",
            navigateTo: () => navigateToAbout(),
            variant: "light-link"
        }
    ]

    return mainNavigationLinks;
}
