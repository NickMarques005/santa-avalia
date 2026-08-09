import { useEffect } from "react";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useDesktopNavigation } from "@/shared/hooks/navigation/nav-types/useDesktopNavigation";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useUserRole } from "@/app/contexts/global/auth/UserRoleContext";
import { UseMutateAsyncFunction } from "@tanstack/react-query";
import { Response } from "@/shared/types/api/response.types";
import { Request_SSOArgs } from "@/shared/types/api/services/authService.types";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { FirebaseError } from "firebase/app";

interface UseProviderRedirectHandlerParams<T = null> {
  ssoAction: UseMutateAsyncFunction<Response<T>, Error, Request_SSOArgs, unknown>;
  setLoading: (loading: boolean) => void;
  successMessagePrefix: string;
  providerName: string;
}

export const useProviderRedirectHandler = <T = null>({
  ssoAction,
  setLoading,
  successMessagePrefix,
  providerName,
}: UseProviderRedirectHandlerParams<T>) => {
  const { userRole } = useUserRole();
  const { refreshUser } = useUser();
  const { success, error } = useRequestToast();
  const { navigateToDashboardOverview } = useDesktopNavigation();

  useEffect(() => {
    const handleRedirectLogin = async () => {
      setLoading(true);
      try {
        const result = await firebaseAuthService.getSSORedirectResult();
        if (!result) return;

        const { idToken, credentials } = result;

        if (!idToken || !credentials || !userRole) {
          throw new Error(`Não foi possível realizar login com ${providerName}.`);
        }

        const ssoResponse = await ssoAction({ idToken, credentials, userRole });

        if (!ssoResponse.success) {
          await firebaseAuthService.logoutFromFirebase();
          throw new Error(ssoResponse.error || `Erro ao realizar login com ${providerName}.`);
        }

        const response = await refreshUser();
        const userName = response?.data?.name ?? "Usuário";

        await navigateToDashboardOverview();
        success(`${successMessagePrefix} ${userName}!`);
      } catch (err) {
        if (isDefaultRequestError(err)) return error(err.message);

        if (err instanceof FirebaseError) {
          error(`Erro no Firebase: ${err.message}`);
        } else {
          error((err as Error).message || "Erro desconhecido durante o login.");
        }

        await firebaseAuthService.logoutFromFirebase();
      } finally {
        setLoading(false);
      }
    };

    handleRedirectLogin();
  }, []);
};
