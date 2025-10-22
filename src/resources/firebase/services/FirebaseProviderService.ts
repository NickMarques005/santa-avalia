import {
  GoogleAuthProvider,
  OAuthProvider,
  linkWithPopup,
  unlink,
  signInWithPopup,
  signInWithCustomToken,
  signOut,
  User,
  UserCredential,
  linkWithRedirect,
  getRedirectResult,
} from "firebase/auth";

import { ProviderId } from "@/shared/types/auth/authProvider.types";
import { FIREBASE_AUTH } from "../FirebaseConfig";

export const firebaseProviderService = {
  /**
   * Login temporário com um provedor SSO
   */
  async signInWithProviderPopup(providerId: ProviderId): Promise<UserCredential> {
    const provider = getProviderInstance(providerId);
    return await signInWithPopup(FIREBASE_AUTH, provider);
  },

  /**
   * Login temporário com um custom token
   */
  async signInWithCustomToken(customToken: string): Promise<User> {
    const result = await signInWithCustomToken(FIREBASE_AUTH, customToken);
    return result.user;
  },

  /**
   * Faz logout do Firebase Client (encerra estado temporário)
   */
  async logoutClient(): Promise<void> {
    await signOut(FIREBASE_AUTH);
  },

  /**
   * Vincula um provedor a um usuário existente (precisa estar autenticado no client SDK com custom token)
   */
  async linkProvider(user: User, providerId: ProviderId): Promise<UserCredential> {
    const provider = getProviderInstance(providerId);
    return await linkWithPopup(user, provider);
  },

  /**
   * Vincula um provedor a um usuário existente (com redirect)
   */
  async linkProviderWithRedirect(user: User, providerId: ProviderId): Promise<void> {
    const provider = getProviderInstance(providerId);
    await linkWithRedirect(user, provider);
  },

  /**
   * Recupera o resultado do redirect após linkProviderWithRedirect
   */
  async getRedirectResult(): Promise<UserCredential | null> {
    return await getRedirectResult(FIREBASE_AUTH);
  },

  /**
   * Desvincula um provedor do usuário autenticado (precisa estar autenticado com custom token)
   */
  async unlinkProvider(user: User, providerId: ProviderId): Promise<void> {
    await unlink(user, providerId);
  }
};

export const getProviderInstance = (providerId: ProviderId) => {
  switch (providerId) {
    case "google.com":
      return new GoogleAuthProvider();
    case "microsoft.com":
      return new OAuthProvider("microsoft.com");
    default:
      throw new Error(`Provider ${providerId} não é suportado.`);
  }
}
