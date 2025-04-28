import { signInWithEmailAndPassword, signOut, UserCredential } from "firebase/auth";
import { FIREBASE_AUTH } from "../FirebaseConfig";

export const firebaseAuthService = {
    /**
     * Faz login com email e senha (retorna o ID Token)
     */
    async loginWithEmailPassword(email: string, password: string): Promise<string> {
        const userCredential: UserCredential = await signInWithEmailAndPassword(FIREBASE_AUTH, email, password);
        const idToken = await userCredential.user.getIdToken();
        return idToken;
    },

    /**
     * Faz logout do Firebase Client
     */
    async logoutFromFirebase(): Promise<void> {
        await signOut(FIREBASE_AUTH);
    }
};