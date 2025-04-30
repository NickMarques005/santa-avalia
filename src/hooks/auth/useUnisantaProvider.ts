import { useLoading } from "../loading/useLoading";
import { UseAuthService } from "../api/auth/useAuthService";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { useProviderAuthHandler } from "./useProviderAuthHandler";

export interface UseUnisantaProviderLogic {
    handleUnisantaLogin: () => Promise<void>;
    handleUnisantaRegister: () => Promise<void>;
    unisantaSignInLoading: LoadingStructure;
}

export const useUnisantaProvider = (): UseUnisantaProviderLogic => {
    const unisantaSignInLoading = useLoading(false);
    const { performSSOSignIn, performSSOSignUp } = UseAuthService(unisantaSignInLoading.setLoading);
    const { handleSSOAuth } = useProviderAuthHandler();

    const handleUnisantaLogin = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithMicrosoft,
        ssoAction: performSSOSignIn,
        setLoading: unisantaSignInLoading.setLoading,
        successMessagePrefix: "Bem-vindo(a) ao SantaAvalia,",
        providerName: "Unisanta"
    });

    const handleUnisantaRegister = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithMicrosoft,
        ssoAction: performSSOSignUp,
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