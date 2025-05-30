import { useLoading } from "../loading/useLoading";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { useProviderAuthHandler } from "./useProviderAuthHandler";
import { useAuthService } from "../api/auth/useAuthService";

export interface UseMicrosoftProviderLogic {
    handleMicrosoftLogin: () => Promise<void>;
    handleMicrosoftRegister: () => Promise<void>
    microsoftSignInLoading: LoadingStructure;
}

export const useMicrosoftProvider = (): UseMicrosoftProviderLogic => {
    const microsoftSignInLoading = useLoading(false);
    const { performSsoSignIn, performSsoSignUp } = useAuthService();
    const { handleSSOAuth } = useProviderAuthHandler();

    const handleMicrosoftLogin = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithMicrosoft,
        ssoAction: performSsoSignIn,
        setLoading: microsoftSignInLoading.setLoading,
        successMessagePrefix: "Bem-vindo(a) ao SantaAvalia,",
        providerName: "Microsoft"
    });

    const handleMicrosoftRegister = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithMicrosoft,
        ssoAction: performSsoSignUp,
        setLoading: microsoftSignInLoading.setLoading,
        successMessagePrefix: "Cadastro realizado com sucesso,",
        providerName: "Microsoft"
    });

    return {
        handleMicrosoftLogin,
        handleMicrosoftRegister,
        microsoftSignInLoading
    };
};