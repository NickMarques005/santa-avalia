import { useLoading } from "../loading/useLoading";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { useProviderAuthHandler } from "./useProviderAuthHandler";
import { useAuthService } from "../api/auth/useAuthService";

export interface UseUnisantaProviderLogic {
    handleUnisantaLogin: () => Promise<void>;
    handleUnisantaRegister: () => Promise<void>;
    unisantaSignInLoading: LoadingStructure;
}

export const useUnisantaProvider = (): UseUnisantaProviderLogic => {
    const unisantaSignInLoading = useLoading(false);
    const { performSsoSignIn, performSsoSignUp } = useAuthService();
    const { handleSSOAuth } = useProviderAuthHandler();

    const handleUnisantaLogin = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithMicrosoft,
        ssoAction: performSsoSignIn,
        setLoading: unisantaSignInLoading.setLoading,
        successMessagePrefix: "Bem-vindo(a) ao SantaAvalia,",
        providerName: "Unisanta"
    });

    const handleUnisantaRegister = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithMicrosoft,
        ssoAction: performSsoSignUp,
        setLoading: unisantaSignInLoading.setLoading,
        successMessagePrefix: "Cadastro realizado com sucesso,",
        providerName: "Unisanta"
    });

    return {
        handleUnisantaLogin,
        handleUnisantaRegister,
        unisantaSignInLoading
    };
};