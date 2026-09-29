import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import { useNavigationHelper } from "../helper/useNavigationHelper";

/**
 * Hook de navegação para rotas da aplicação autenticada (App).
 */
export const useAppNavigation = () => {
  const { navigateTo, hardNavigateTo } = useNavigationHelper();

  return {
    navigateToAppRoot: () => navigateTo(CompleteAppPaths.ROOT),
    hardNavigateToAppRoot: () => hardNavigateTo(CompleteAppPaths.ROOT),

    navigateToDesktop: () => navigateTo(CompleteAppPaths.DESKTOP),
    hardNavigateToDesktop: () => hardNavigateTo(CompleteAppPaths.DESKTOP),

    navigateToHome: () => navigateTo(CompleteAppPaths.HOME),
    hardNavigateToHome: () => hardNavigateTo(CompleteAppPaths.HOME),

    navigateToEvents: () => navigateTo(CompleteAppPaths.EVENTS),
    hardNavigateToEvents: () => hardNavigateTo(CompleteAppPaths.EVENTS),

    navigateToFormBuilder: () => navigateTo(CompleteAppPaths.FORM_BUILDER),
    hardNavigateToFormBuilder: () => hardNavigateTo(CompleteAppPaths.FORM_BUILDER),

    navigateToEvaluations: () => navigateTo(CompleteAppPaths.EVALUATIONS),
    hardNavigateToEvaluations: () => hardNavigateTo(CompleteAppPaths.EVALUATIONS),

    navigateToSettings: () => navigateTo(CompleteAppPaths.SETTINGS),
    hardNavigateToSettings: () => hardNavigateTo(CompleteAppPaths.SETTINGS),
  };
};