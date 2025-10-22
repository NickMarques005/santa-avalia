import { AuthAppUrl } from "@/shared/constants/url/auth-app/AuthAppUrl";
import { AuthPaths } from "@/shared/constants/paths/authPaths";
import { useNavigationHelper } from "../helper/useNavigationHelper";

/**
 * Hook de navegação para o app externo de autenticação.
 */
export const useAuthAppNavigation = () => {
  const { hardNavigateTo, openInNewTab } = useNavigationHelper();

  const buildAuthAppUrl = (path: string) => {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    return `${AuthAppUrl}${normalizedPath}`;
  };

  return {
    // Navegação com recarregamento forçado
    hardNavigateToSignIn: () =>
      hardNavigateTo(buildAuthAppUrl(AuthPaths.SIGNIN)),
    hardNavigateToSignUp: () =>
      hardNavigateTo(buildAuthAppUrl(AuthPaths.SIGNUP)),
    hardNavigateToForgotPassword: () =>
      hardNavigateTo(buildAuthAppUrl(AuthPaths.FORGOT_PASSWORD)),
    hardNavigateToResetPassword: (token: string) =>
      hardNavigateTo(
        buildAuthAppUrl(`${AuthPaths.RESET_PASSWORD}?token=${token}`)
      ),
    hardNavigateToVerifyAccountSuccess: () =>
      hardNavigateTo(buildAuthAppUrl(AuthPaths.VERIFY_ACCOUNT_SUCCESS)),

    // Abrir em nova aba
    openSignInInNewTab: () => openInNewTab(buildAuthAppUrl(AuthPaths.SIGNIN)),
    openSignUpInNewTab: () => openInNewTab(buildAuthAppUrl(AuthPaths.SIGNUP)),
    openForgotPasswordInNewTab: () =>
      openInNewTab(buildAuthAppUrl(AuthPaths.FORGOT_PASSWORD)),
    openResetPasswordInNewTab: (token: string) =>
      openInNewTab(
        buildAuthAppUrl(`${AuthPaths.RESET_PASSWORD}?token=${token}`)
      ),
    openVerifyAccountSuccessInNewTab: () =>
      openInNewTab(buildAuthAppUrl(AuthPaths.VERIFY_ACCOUNT_SUCCESS)),
  };
};
