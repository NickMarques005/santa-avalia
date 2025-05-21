import {
    GoogleAuthProvider, OAuthProvider, signInWithEmailAndPassword,
    signInWithPopup,
    signOut, UserCredential
} from "firebase/auth";
import { FIREBASE_AUTH } from "../FirebaseConfig";
import { SSOCredentials } from "@/types/auth/ProviderTypes";

export const firebaseAuthService = {
    /**
     * Faz login com email e senha (retorna o ID Token)
     */
    async loginWithEmailPassword(email: string, password: string): Promise<string> {
        const userCredential: UserCredential = await signInWithEmailAndPassword(FIREBASE_AUTH, email, password);
        const idToken = await userCredential.user.getIdToken();
        return idToken;
    },

    async loginWithGoogle(): Promise<{ idToken: string, credentials: SSOCredentials }> {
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
                uid: user.uid
            }
        };
    },

    async loginWithMicrosoft(): Promise<{ idToken: string, credentials: SSOCredentials }> {

        const provider = new OAuthProvider("microsoft.com");    // Provider da microsoft
        const result = await signInWithPopup(FIREBASE_AUTH, provider);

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

    /**
     * Faz logout do Firebase Client
     */
    async logoutFromFirebase(): Promise<void> {
        await signOut(FIREBASE_AUTH);
    }
};