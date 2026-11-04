import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import { useNavigationHelper } from "../helper/useNavigationHelper";

/**
 * Hook de navegação para as rotas da área de Configurações.
 */
export const useSettingsNavigation = () => {
  const { navigateTo, hardNavigateTo } = useNavigationHelper();

  return {
    navigateToSettingsRoot: () => navigateTo(CompleteSettingsPaths.ROOT),
    hardNavigateToSettingsRoot: () =>
      hardNavigateTo(CompleteSettingsPaths.ROOT),

    navigateToProfileSettings: () => navigateTo(CompleteSettingsPaths.PROFILE),
    navigateToAccountManagement: () =>
      navigateTo(CompleteSettingsPaths.ACCOUNT_MANAGEMENT),
    navigateToLoginMethods: () =>
      navigateTo(CompleteSettingsPaths.LOGIN_METHODS),
    navigateToAuthenticationSettings: () =>
      navigateTo(CompleteSettingsPaths.AUTHENTICATION),
    navigateToSessionSettings: () => navigateTo(CompleteSettingsPaths.SESSIONS),
    navigateToNotificationsSettings: () =>
      navigateTo(CompleteSettingsPaths.NOTIFICATIONS),
    navigateToHelpSettings: () => navigateTo(CompleteSettingsPaths.HELP),
    navigateToLegalSettings: () => navigateTo(CompleteSettingsPaths.LEGAL),
  };
};
