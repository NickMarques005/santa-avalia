import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";

/**
 * Inicia o login via redirect com um provedor (Google ou Microsoft).
 * A lógica principal de login será continuada após o redirect.
 */
export const useProviderRedirect = () => {
  const startGoogleRedirect = () => {
    firebaseAuthService.startRedirectLoginWithGoogle();
  };

  const startMicrosoftRedirect = () => {
    firebaseAuthService.startRedirectLoginWithMicrosoft();
  };

  return {
    startGoogleRedirect,
    startMicrosoftRedirect,
  };
};