// hooks/auth/useGoogleProviderHandler.ts
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { LoadingStructure } from "@/shared/types/components/loading.types";
import { useProviderRedirect } from "./sso-redirect/useProviderRedirect";

export interface UseGoogleProviderLogic {
  handleGoogleLogin: () => void;
  handleGoogleRegister: () => void;
  googleSignInLoading: LoadingStructure;
}

export const useGoogleProviderHandler = (): UseGoogleProviderLogic => {
  const googleSignInLoading = useLoading(false);
  const { startGoogleRedirect } = useProviderRedirect();

  const handleGoogleLogin = () => {
    googleSignInLoading.setLoading(true);
    startGoogleRedirect(); // redireciona -> o resultado será tratado depois
  };

  const handleGoogleRegister = () => {
    googleSignInLoading.setLoading(true);
    startGoogleRedirect();
  };

  return {
    handleGoogleLogin,
    handleGoogleRegister,
    googleSignInLoading,
  };
};