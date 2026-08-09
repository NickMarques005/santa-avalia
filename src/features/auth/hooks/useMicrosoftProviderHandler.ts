import { useLoading } from "@/shared/hooks/loading/useLoading";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { LoadingStructure } from "@/shared/types/components/loading.types";
import { useProviderAuthHandler } from "./useProviderAuthHandler";
import { useAuthService } from "./useAuthService";

export interface UseMicrosoftProviderLogic {
    handleMicrosoftLogin: () => Promise<void>;
    handleMicrosoftRegister: () => Promise<void>
    microsoftSignInLoading: LoadingStructure;
}

export const useMicrosoftProviderHandler = (): UseMicrosoftProviderLogic => {
    const microsoftSignInLoading = useLoading(false);
    const { ssoSignIn, ssoSignUp } = useAuthService();
    const { handleSSOAuth } = useProviderAuthHandler();

    const handleMicrosoftLogin = () => handleSSOAuth({
        providerLogin: firebaseAuthService.startRedirectLoginWithMicrosoft,
        ssoAction: ssoSignIn.mutateAsync,
        setLoading: microsoftSignInLoading.setLoading,
        successMessagePrefix: "Bem-vindo(a) ao SantaAvalia,",
        providerName: "Microsoft"
    });

    const handleMicrosoftRegister = () => handleSSOAuth({
        providerLogin: firebaseAuthService.startRedirectLoginWithMicrosoft,
        ssoAction: ssoSignUp.mutateAsync,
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