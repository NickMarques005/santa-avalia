import { useLoading } from "../loading/useLoading";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { LoadingStructure } from "@/types/loading/LoadingTypes";
import { useProviderAuthHandler } from "./useProviderAuthHandler";
import { useAuthService } from "../api/auth/useAuthService";


export interface UseGoogleProviderLogic {
    handleGoogleLogin: () => Promise<void>;
    handleGoogleRegister: () => Promise<void>;
    googleSignInLoading: LoadingStructure;
}

export const useGoogleProvider = (): UseGoogleProviderLogic => {
    const googleSignInLoading = useLoading(false);
    const { performSsoSignIn, performSsoSignUp } = useAuthService();
    const { handleSSOAuth } = useProviderAuthHandler();

    const handleGoogleLogin = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithGoogle,
        ssoAction: performSsoSignIn,
        setLoading: googleSignInLoading.setLoading,
        successMessagePrefix: "Bem-vindo(a) ao SantaAvalia,",
        providerName: "Google"
    });

    const handleGoogleRegister = () => handleSSOAuth({
        providerLogin: firebaseAuthService.loginWithGoogle,
        ssoAction: performSsoSignUp,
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