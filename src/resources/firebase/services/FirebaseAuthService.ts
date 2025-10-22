import {
  EmailAuthProvider,
    getRedirectResult,
  GoogleAuthProvider,
  linkWithCredential,
  OAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User,
  UserCredential,
} from "firebase/auth";
import { FIREBASE_AUTH } from "../FirebaseConfig";
import { SSOCredentials } from "@/shared/types/auth/authProvider.types";

export const firebaseAuthService = {
  /**
   * Faz login com email e senha (retorna o ID Token)
   */
  async loginWithEmailPassword(
    email: string,
    password: string
  ): Promise<string> {
    const userCredential: UserCredential = await signInWithEmailAndPassword(
      FIREBASE_AUTH,
      email,
      password
    );
    const idToken = await userCredential.user.getIdToken();
    return idToken;
  },

  /**
   * Inicia login com redirect (Google)
   * */
  startRedirectLoginWithGoogle(): void {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    signInWithRedirect(FIREBASE_AUTH, provider);
  },

  /**
   * Inicia login com redirect (Microsoft)
   *  */
  startRedirectLoginWithMicrosoft(): void {
    const provider = new OAuthProvider("microsoft.com");
    provider.setCustomParameters({ prompt: "select_account" });
    signInWithRedirect(FIREBASE_AUTH, provider);
  },

   /**
    * Recupera o resultado após o redirect (Google/Microsoft)
    *  */
  async getSSORedirectResult(): Promise<null | { idToken: string; credentials: SSOCredentials }> {
    const result = await getRedirectResult(FIREBASE_AUTH);
    if (!result) return null;

    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      idToken,
      credentials: {
        email: user.email!,
        name: user.displayName ?? "Usuário",
        avatar: user.photoURL ?? "",
        uid: user.uid
      }
    };
  },

  async popupLoginWithGoogle(): Promise<{
    idToken: string;
    credentials: SSOCredentials;
  }> {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const result = await signInWithPopup(FIREBASE_AUTH, provider);

    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      idToken,
      credentials: {
        email: user.email!,
        name: user.displayName ?? "Usuário",
        avatar: user.photoURL ?? "",
        uid: user.uid,
      },
    };
  },

  async popupLoginWithMicrosoft(): Promise<{
    idToken: string;
    credentials: SSOCredentials;
  }> {
    const provider = new OAuthProvider("microsoft.com"); // Provider da microsoft
    provider.setCustomParameters({ prompt: "select_account" });
    const result = await signInWithPopup(FIREBASE_AUTH, provider);

    const user = result.user;
    const idToken = await user.getIdToken();

    return {
      idToken,
      credentials: {
        email: user.email!,
        name: user.displayName ?? "Usuário",
        avatar: user.photoURL ?? "",
        uid: user.uid,
      },
    };
  },

  /**
   * Faz logout do Firebase Client
   */
  async logoutFromFirebase(): Promise<void> {
    await signOut(FIREBASE_AUTH);
  },

  /**
   * Vincula novo provedor de email e senha ao usuário existente
   */
  async linkWithEmailPassword(
  user: User,
  email: string,
  password: string
): Promise<void> {
  const credential = EmailAuthProvider.credential(email, password);
  await linkWithCredential(user, credential);
}
};
