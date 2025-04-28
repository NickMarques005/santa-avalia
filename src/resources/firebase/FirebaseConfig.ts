import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, inMemoryPersistence, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from 'firebase/storage';

/*
*   Configuração do Firebase (Aplicação React)
*/

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const FIREBASE_APP = initializeApp(firebaseConfig);
const FIREBASE_AUTH = getAuth(FIREBASE_APP);

// Configura a persistência como NONE para não manter o estado de autenticação entre recargas ou reinícios
setPersistence(FIREBASE_AUTH, inMemoryPersistence)
    .catch((error) => {
        console.error("Erro ao configurar persistência do Firebase Auth:", error);
    });

const FIREBASE_STORAGE = getStorage(FIREBASE_APP);

export { FIREBASE_APP, FIREBASE_AUTH, FIREBASE_STORAGE };
