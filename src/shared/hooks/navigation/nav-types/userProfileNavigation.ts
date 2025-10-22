import { profileViewPath } from "@/shared/constants/paths/main/profilePaths";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";

export const useProfileNavigation = () => {
  const { navigateTo, hardNavigateTo } = useNavigationHelper();

  /**
   * Navega para a página de visualização de profile.
   * Aceita username com ou sem '@' — sempre redireciona para "/perfil/@username"
   */
  const navigateToViewProfile = (
    username?: string,
    options?: { replace?: boolean; state?: Record<string, unknown> }
  ) => {
    if (!username) return;
    const cleaned = username.startsWith("@") ? username.slice(1) : username;
    const path = profileViewPath(cleaned);
    navigateTo(path, { replace: !!options?.replace, state: options?.state });
  };

  const hardNavigateToViewProfile = (
    username?: string
  ) => {
    if (!username) return;
    const cleaned = username.startsWith("@") ? username.slice(1) : username;
    const path = profileViewPath(cleaned);
    hardNavigateTo(path);
  };

  /*
  const goToSearch = (options?: { replace?: boolean; state?: Record<string, unknown> }) => {
    navigateTo(CompleteProfilePaths.SEARCH, { replace: options?.replace, state: options?.state });
  };*/

  return {
    navigateToViewProfile,
    hardNavigateToViewProfile
  };
};

export default useProfileNavigation;
