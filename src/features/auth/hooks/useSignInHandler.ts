import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useAuthService } from "./useAuthService";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useDesktopNavigation } from "@/shared/hooks/navigation/nav-types/useDesktopNavigation";
import { SignInFormState } from "@/shared/types/auth/authForm.types";
import { isFirebaseError } from "@/shared/types/type-guards/isFirebaseError";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { Request_CheckUserAccountArgs } from "@/shared/types/api/services/authService.types";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { LoadingStructure } from "@/shared/types/components/loading.types";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";

export interface UseSignInLogic {
  signIn: (
    form: SignInFormState,
    userRole: UserRole
  ) => Promise<boolean | void>;
  signInLoading: LoadingStructure;
}

export const useSignInHandler = (): UseSignInLogic => {
  const signInLoading = useLoading(false);
  const { checkUserAccount, createSession } = useAuthService();
  const { success, error } = useRequestToast();
  const { refreshUser } = useUser();
  const { navigateToDashboardOverview } = useDesktopNavigation();

  const signIn = async (form: SignInFormState, userRole: UserRole) => {
    signInLoading.setLoading(true);

    try {
      const sessionOnly = form.rememberMe ? false : true;
      const credentials: Request_CheckUserAccountArgs = {
        email: form.email,
        role: userRole,
      };

      const checkResponse = await checkUserAccount.mutateAsync(credentials);
      if (!checkResponse.success) {
        error(checkResponse.error || "Conta inválida ou não verificada.");
        return false;
      }

      const idToken = await firebaseAuthService.loginWithEmailPassword(
        form.email,
        form.password
      );

      const sessionResponse = await createSession.mutateAsync({
        idToken,
        sessionOnly,
      });
      if (!sessionResponse.success) {
        await firebaseAuthService.logoutFromFirebase();
        error(sessionResponse.error || "Erro ao criar sessão.");
        return false;
      }

      await refreshUser();
      await navigateToDashboardOverview();

      success(`Bem-vindo(a) ao SantaAvalia!`);
      return true;
    } catch (err) {
      await firebaseAuthService.logoutFromFirebase();
      console.log("Erro ao logar: ", err);

      if (isFirebaseError(err)) {
        if (
          err.code === "auth/invalid-credential" ||
          err.code === "auth/wrong-password"
        )
          return error("E-mail ou senha incorretos.");
        if (err.code === "auth/user-not-found")
          return error("Usuário não encontrado.");
      }

      if (isDefaultRequestError(err)) {
        return error(err.message);
      }

      error("Houve um erro inesperado. Tente novamente.");
      return false;
    } finally {
      signInLoading.setLoading(false);
    }
  };

  return { signIn, signInLoading };
};
