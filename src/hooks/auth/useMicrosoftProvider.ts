import { useLoading } from "../loading/useLoading";
import { useRequestToast } from "../toast/useRequestToast";
import { UseAuthService } from "../api/auth/useAuthService";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { useUser } from "@/providers/user/UserProvider";
import { useDesktopNavigation } from "../navigation/useDesktopNavigation";
import { useUserRole } from "@/providers/auth/UserRoleProvider";
import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { FirebaseError } from "firebase/app";

export interface UseMicrosoftProviderLogic {
    handleMicrosoftSignIn: () => Promise<void>;
    microsoftSignInLoading: LoadingStructure;
}

export const useMicrosoftProvider = (): UseMicrosoftProviderLogic => {
    const microsoftSignInLoading = useLoading(false);
    const { success, error } = useRequestToast();
    const { performSingleSignOn } = UseAuthService(microsoftSignInLoading.setLoading);
    const { refreshUser } = useUser();
    const { navigateToDashboardOverview } = useDesktopNavigation();
    const { userRole } = useUserRole();


    // Chamar isso no carregamento da página após redirecionamento
    const handleMicrosoftSignIn = async () => {
        microsoftSignInLoading.loading = true;
        try {
            const { idToken, credentials } = await firebaseAuthService.loginWithMicrosoft();

            if (!idToken || !credentials) {
                error("Não foi possível realizar login com a Microsoft.");
                return;
            }

            const ssoResponse = await performSingleSignOn({
                idToken,
                credentials,
                userRole
            });

            if (!ssoResponse.success) {
                await firebaseAuthService.logoutFromFirebase();
                error(ssoResponse.error || "Erro ao realizar login com sua conta Microsoft.");
                return;
            }

            const response = await refreshUser();
            navigateToDashboardOverview();
            const userName = response?.data?.name || "Usuário";
            success(`Bem-vindo(a) ao SantaAvalia, ${userName}!`);
        } catch (err) {
            console.error(err);
            if (err instanceof FirebaseError) {
                if (err.code === "auth/popup-closed-by-user") {
                    error("Login cancelado. A janela foi fechada.");
                } else if (err.code === "auth/cancelled-popup-request") {
                    error("Login interrompido. Outra tentativa de login estava em andamento.");
                } else if (err.code === "auth/account-exists-with-different-credential") {
                    error("Essa conta já está autenticada com outro provedor");
                }
                else {
                    await firebaseAuthService.logoutFromFirebase();
                    error("Erro inesperado: " + err.message);
                }
            } else {
                await firebaseAuthService.logoutFromFirebase();
                error("Erro desconhecido durante o login.");
            }
        }
        finally {
            microsoftSignInLoading.loading = false;
        }
    };

    return {
        handleMicrosoftSignIn,
        microsoftSignInLoading
    };
};