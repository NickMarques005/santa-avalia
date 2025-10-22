import MainPaths from "@/shared/constants/paths/mainPaths";
import { NavigationLinkStructure } from "@/shared/types/components/link.types";

export const useMainPageLinks = () => {

  const mainNavigationLinks: NavigationLinkStructure[] = [
    {
      label: "Eventos",
      to: MainPaths.EVENTS
    },
    {
      label: "Colaboradores",
      to: MainPaths.COLLABORATORS
    },
    {
      label: "Projetos",
      to: MainPaths.PROJECTS
    },
    {
      label: "Sobre",
      to: MainPaths.ABOUT
    },
  ];

  return mainNavigationLinks;
};
