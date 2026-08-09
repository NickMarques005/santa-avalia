import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";

export const useProviderRedirectStarter = () => {
  const startMicrosoftRedirect = () => {
    return firebaseAuthService.startRedirectLoginWithMicrosoft();
  };

  const startGoogleRedirect = () => {
    return firebaseAuthService.startRedirectLoginWithGoogle();
  };

  return {
    startMicrosoftRedirect,
    startGoogleRedirect,
  };
};