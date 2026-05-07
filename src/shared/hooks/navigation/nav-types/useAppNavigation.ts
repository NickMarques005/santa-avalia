import AppPaths, { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import { useNavigationHelper } from "../helper/useNavigationHelper";

/**
 * Hook de navegação para rotas da aplicação autenticada (App).
 */
export const useAppNavigation = () => {
  const { navigateTo, hardNavigateTo } = useNavigationHelper();

  return {
    navigateToAppRoot: () => navigateTo(AppPaths.ROOT),
    hardNavigateToAppRoot: () => hardNavigateTo(CompleteAppPaths.ROOT),

    navigateToDesktop: () => navigateTo(AppPaths.DESKTOP),
    hardNavigateToDesktop: () => hardNavigateTo(CompleteAppPaths.DESKTOP),

    navigateToHome: () => navigateTo(AppPaths.HOME),
    hardNavigateToHome: () => hardNavigateTo(CompleteAppPaths.HOME),

    navigateToEvents: () => navigateTo(AppPaths.EVENTS),
    hardNavigateToEvents: () => hardNavigateTo(AppPaths.EVENTS),

    navigateToFormBuilder: () => navigateTo(AppPaths.FORM_BUILDER),
    hardNavigateToFormBuilder: () => hardNavigateTo(CompleteAppPaths.FORM_BUILDER),

    navigateToEvaluations: () => navigateTo(AppPaths.EVALUATIONS),
    hardNavigateToEvaluations: () => hardNavigateTo(CompleteAppPaths.EVALUATIONS),

    navigateToSettings: () => navigateTo(AppPaths.SETTINGS),
    hardNavigateToSettings: () => hardNavigateTo(CompleteAppPaths.SETTINGS),
  };
};