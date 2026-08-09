// hooks/auth/useProviderAuthHandler.ts
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useDesktopNavigation } from "@/shared/hooks/navigation/nav-types/useDesktopNavigation";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useUserRole } from "@/app/contexts/global/auth/UserRoleContext";
import { UseMutateAsyncFunction } from "@tanstack/react-query";
import { Response } from "@/shared/types/api/response.types";
import { Request_SSOArgs } from "@/shared/types/api/services/authService.types";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { FirebaseError } from "firebase/app";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { SSOCredentials } from "@/shared/types/auth/authProvider.types";

interface HandleSSOAuthParams<T = null> {
  idToken: string;
  credentials: SSOCredentials;
  ssoAction: UseMutateAsyncFunction<Response<T>, Error, Request_SSOArgs, unknown>;
  setLoading: (loading: boolean) => void;
  successMessagePrefix: string;
  providerName: string;
}

export const useProviderAuthHandler = () => {
  const { refreshUser } = useUser();
  const { userRole } = useUserRole();
  const { success, error } = useRequestToast();
  const { navigateToDashboardOverview } = useDesktopNavigation();

  const handleSSOAuth = async <T = null>({
    idToken,
    credentials,
    ssoAction,
    setLoading,
    successMessagePrefix,
    providerName,
  }: HandleSSOAuthParams<T>) => {
    setLoading(true);
    try {
      if (!idToken || !credentials || !userRole) {
        console.error(`Não foi possível realizar login com ${providerName}.`);
        return;
      }

      const ssoResponse = await ssoAction({ idToken, credentials, userRole });

      if (!ssoResponse.success) {
        await firebaseAuthService.logoutFromFirebase();
        console.error(
          ssoResponse.error || `Erro ao realizar login com ${providerName}.`
        );
        return;
      }

      const response = await refreshUser();
      const userName = response?.data?.name || "Usuário";

      await navigateToDashboardOverview();
      success(`${successMessagePrefix} ${userName}!`);
    } catch (err) {
      if (isDefaultRequestError(err)) return error(err.message);

      if (err instanceof FirebaseError) {
        if (err.code === "auth/account-exists-with-different-credential") {
          error("Essa conta já está autenticada com outro provedor.");
        } else {
          error("Erro inesperado: " + err.message);
        }
      } else {
        error((err as Error).message || "Erro desconhecido durante o login.");
      }

      await firebaseAuthService.logoutFromFirebase();
    } finally {
      setLoading(false);
    }
  };

  return { handleSSOAuth };
};