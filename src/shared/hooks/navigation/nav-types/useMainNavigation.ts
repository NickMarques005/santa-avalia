import MainPaths from "@/shared/constants/paths/mainPaths";
import { useNavigationHelper } from "../helper/useNavigationHelper";

/**
 * Hook de navegação para rotas públicas do site principal.
 */
export const useMainNavigation = () => {
  const { navigateTo, hardNavigateTo } = useNavigationHelper();

  return {
    navigateToMainRoot: () => navigateTo(MainPaths.ROOT),
    hardNavigateToMainRoot: () => hardNavigateTo(MainPaths.ROOT),

    navigateToEvents: () => navigateTo(MainPaths.EVENTS),
    hardNavigateToEvents: () => hardNavigateTo(MainPaths.EVENTS),

    navigateToProjects: () => navigateTo(MainPaths.PROJECTS),
    hardNavigateToProjects: () => hardNavigateTo(MainPaths.PROJECTS),

    navigateToCollaborators: () => navigateTo(MainPaths.COLLABORATORS),
    hardNavigateToCollaborators: () => hardNavigateTo(MainPaths.COLLABORATORS),

    navigateToHelp: () => navigateTo(MainPaths.HELP),
    hardNavigateToHelp: () => hardNavigateTo(MainPaths.HELP),

    navigateToAbout: () => navigateTo(MainPaths.ABOUT),
    hardNavigateToAbout: () => hardNavigateTo(MainPaths.ABOUT),
  };
};
