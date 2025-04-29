import { useLoading } from "../loading/useLoading";
import { useRequestToast } from "../toast/useRequestToast";
import { UseAuthService } from "../api/auth/useAuthService";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { useUser } from "@/providers/user/UserProvider";
import { useDesktopNavigation } from "../navigation/useDesktopNavigation";
import { useUserRole } from "@/providers/auth/UserRoleProvider";
import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { FirebaseError } from "firebase/app";

export interface UseGoogleProviderLogic {
    handleGoogleSignIn: () => Promise<void>;
    googleSignInLoading: LoadingStructure;
}

export const useGoogleProvider = (): UseGoogleProviderLogic => {
    const googleSignInLoading = useLoading(false);
    const { success, error } = useRequestToast();
    const { performSingleSignOn } = UseAuthService(googleSignInLoading.setLoading);
    const { refreshUser } = useUser();
    const { navigateToDashboardOverview } = useDesktopNavigation();
    const { userRole } = useUserRole();

    const handleGoogleSignIn = async () => {
        googleSignInLoading.setLoading(true);
        try {

            // 1. Faz login no Firebase com Google Provider
            const { idToken, credentials } = await firebaseAuthService.loginWithGoogle();

            if (!idToken || !credentials) {
                error("Não foi possível realizar login com o Google.");
                return;
            }

            // 2. Faz Single Sign-On no backend
            const ssoResponse = await performSingleSignOn({
                idToken, credentials, userRole
            });

            if (!ssoResponse.success) {
                // Algo deu errado na criação da sessão
                await firebaseAuthService.logoutFromFirebase();
                error(ssoResponse.error || "Erro ao realizar Single Sign-On.");
                return;
            }

            // 3. Atualiza os dados do usuário
            const response = await refreshUser();

            // 4. Navega para dashboard
            navigateToDashboardOverview();

            const userName = response?.data?.name || "Usuário";

            success(`Bem-vindo(a) ao SantaAvalia, ${userName}!`);
            console.log(ssoResponse);

        } catch (err: any) {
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
        } finally {
            googleSignInLoading.setLoading(false);
        }
    };


    return {
        handleGoogleSignIn,
        googleSignInLoading,
    };
};