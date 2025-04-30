import { useLoading } from "../loading/useLoading";
import { UseAuthService } from "../api/auth/useAuthService";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { useProviderAuthHandler } from "./useProviderAuthHandler";
export interface UseGoogleProviderLogic {
    handleGoogleLogin: () => Promise<void>;
    handleGoogleRegister: () => Promise<void>;
    googleSignInLoading: LoadingStructure;
}

export const useGoogleProvider = (): UseGoogleProviderLogic => {
    const googleSignInLoading = useLoading(false);
    const { performSSOSignIn, performSSOSignUp } = UseAuthService(googleSignInLoading.setLoading);
    const { handleSSOAuth } = useProviderAuthHandler();

    const handleGoogleLogin = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithGoogle,
        ssoAction: performSSOSignIn,
        setLoading: googleSignInLoading.setLoading,
        successMessagePrefix: "Bem-vindo(a) ao SantaAvalia,",
        providerName: "Google"
    });

    const handleGoogleRegister = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithGoogle,
        ssoAction: performSSOSignUp,
        setLoading: googleSignInLoading.setLoading,
        successMessagePrefix: "Cadastro realizado com sucesso,",
        providerName: "Google"
    });

    return {
        handleGoogleLogin,
        handleGoogleRegister,
        googleSignInLoading
    };
};