import type { Messaging, MessagePayload } from "firebase/messaging";
import { FIREBASE_APP } from "../FirebaseConfig";

/*
 *   FCM (Web Push) — tudo em import dinâmico: o pacote `firebase/messaging` só é
 *   baixado (chunk `vendor-firebase`) quando o usuário de fato usa push.
 */

const SERVICE_WORKER_URL = "/firebase-messaging-sw.js";
const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY as string | undefined;

let messagingPromise: Promise<Messaging | null> | null = null;

/** APIs do navegador necessárias (não garante suporte do FCM — ver `getFirebaseMessaging`). */
export const isPushApiAvailable = () =>
  typeof window !== "undefined" &&
  "serviceWorker" in navigator &&
  "PushManager" in window &&
  "Notification" in window;

/** `null` = sem suporte (navegador sem Push API, iOS fora da Tela de Início, contexto inseguro...). */
export const getFirebaseMessaging = (): Promise<Messaging | null> => {
  if (!messagingPromise) {
    messagingPromise = (async () => {
      if (!isPushApiAvailable()) return null;
      const { isSupported, getMessaging } = await import("firebase/messaging");
      if (!(await isSupported())) return null;
      return getMessaging(FIREBASE_APP);
    })().catch((error) => {
      console.error("Erro ao inicializar o Firebase Messaging:", error);
      return null;
    });
  }
  return messagingPromise;
};

/** Service worker não lê `import.meta.env` — a config vai pela query string (valores públicos). */
const buildServiceWorkerUrl = () => {
  const params = new URLSearchParams({
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? "",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? "",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "",
    appId: import.meta.env.VITE_FIREBASE_APP_ID ?? "",
  });
  return `${SERVICE_WORKER_URL}?${params.toString()}`;
};

/**
 * Obtém (ou reaproveita) o token FCM deste navegador. Só deve ser chamado com a permissão
 * já `granted` — pedir permissão é responsabilidade de um gesto do usuário (`PushProvider.enable`).
 */
export const requestPushToken = async (): Promise<string | null> => {
  if (!VAPID_KEY) {
    console.warn("VITE_FIREBASE_VAPID_KEY não configurada — Web Push desativado.");
    return null;
  }

  const messaging = await getFirebaseMessaging();
  if (!messaging) return null;

  const registration = await navigator.serviceWorker.register(buildServiceWorkerUrl(), { scope: "/" });
  await navigator.serviceWorker.ready;

  const { getToken } = await import("firebase/messaging");
  return getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: registration });
};

/** Invalida o token atual no FCM (o próximo `getToken` gera outro). */
export const deletePushToken = async (): Promise<boolean> => {
  const messaging = await getFirebaseMessaging();
  if (!messaging) return false;
  const { deleteToken } = await import("firebase/messaging");
  return deleteToken(messaging);
};

/** Mensagens que chegam com o app em foreground (em background quem exibe é o service worker). */
export const onForegroundMessage = async (handler: (payload: MessagePayload) => void): Promise<() => void> => {
  const messaging = await getFirebaseMessaging();
  if (!messaging) return () => {};
  const { onMessage } = await import("firebase/messaging");
  return onMessage(messaging, handler);
};
