import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { FirebaseError } from "firebase/app";
import { useRequestToast } from "../toast/useRequestToast";
import { useDesktopNavigation } from "../navigation/nav-types/useDesktopNavigation";
import { useUserRole } from "@/providers/auth/UserRoleProvider";
import { useUser } from "@/providers/user/UserProvider";
import { Response } from "@/types/api/ResponseTypes";
import { Request_SSOArgs } from "@/types/api/services/ServiceAuthTypes";
import { SSOCredentials } from "@/types/auth/ProviderTypes";

export interface DefaultSSOAuth {
    providerLogin: () => Promise<{idToken: string; credentials: SSOCredentials;}>
    ssoAction: (args: Request_SSOArgs, stopLoading?: boolean) => Promise<Response<any>>;
    setLoading: (loading: boolean) => void;
    successMessagePrefix: string;
    providerName: string;
}

export const useProviderAuthHandler = () => {
    
    const { refreshUser } = useUser();
    const { userRole } = useUserRole();
    const { success, error } = useRequestToast();
    const { navigateToDashboardOverview } = useDesktopNavigation();

    const handleSSOAuth = async ({
        providerLogin,
        ssoAction,
        setLoading,
        successMessagePrefix,
        providerName
    }: DefaultSSOAuth) => {
        setLoading(true);
        try {
            const { idToken, credentials } = await providerLogin();

            if (!idToken || !credentials || !userRole) {
                throw new Error(`Não foi possível realizar login com ${providerName}.`);
            }
            
            const stopLoading = false;  // Não parar SSO até o final da operação            
            const ssoResponse = await ssoAction({ idToken, credentials, userRole }, stopLoading);

            if (!ssoResponse.success) {
                await firebaseAuthService.logoutFromFirebase();
                throw new Error(ssoResponse.error || `Erro ao realizar login com ${providerName}.`);
            }

            
            const response = await refreshUser();
            const userName = response?.data?.name || "Usuário";

            await navigateToDashboardOverview();

            success(`${successMessagePrefix} ${userName}!`)
        } catch (err) {
            if (err instanceof FirebaseError) {
                if (err.code === "auth/popup-closed-by-user") {
                    error("Login cancelado. A janela foi fechada.");
                } else if (err.code === "auth/cancelled-popup-request") {
                    error("Login interrompido. Outra tentativa de login estava em andamento.");
                } else if (err.code === "auth/account-exists-with-different-credential") {
                    error("Essa conta já está autenticada com outro provedor");
                } else {
                    await firebaseAuthService.logoutFromFirebase();
                    error("Erro inesperado: " + err.message);
                }
            } else {
                await firebaseAuthService.logoutFromFirebase();
                error((err as Error).message || "Erro desconhecido durante o login.");
            }
        } finally {
            setLoading(false);
        }
    };

    return { handleSSOAuth }
}