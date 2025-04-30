import { useLoading } from "../loading/useLoading";
import { UseAuthService } from "../api/auth/useAuthService";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { useProviderAuthHandler } from "./useProviderAuthHandler";

export interface UseMicrosoftProviderLogic {
    handleMicrosoftLogin: () => Promise<void>;
    handleMicrosoftRegister: () => Promise<void>
    microsoftSignInLoading: LoadingStructure;
}

export const useMicrosoftProvider = (): UseMicrosoftProviderLogic => {
    const microsoftSignInLoading = useLoading(false);
    const { performSSOSignIn, performSSOSignUp } = UseAuthService(microsoftSignInLoading.setLoading);
    const { handleSSOAuth } = useProviderAuthHandler();

    const handleMicrosoftLogin = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithMicrosoft,
        ssoAction: performSSOSignIn,
        setLoading: microsoftSignInLoading.setLoading,
        successMessagePrefix: "Bem-vindo(a) ao SantaAvalia,",
        providerName: "Microsoft"
    });

    const handleMicrosoftRegister = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithMicrosoft,
        ssoAction: performSSOSignUp,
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