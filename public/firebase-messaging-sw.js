/**
 * Service Worker do FCM (Web Push).
 *
 * - Precisa ficar na RAIZ (/firebase-messaging-sw.js) para ter escopo sobre o app inteiro.
 * - Service worker não lê `import.meta.env`: a config do Firebase chega pela query string
 *   do registro (ver `FirebaseMessagingService.ts`), mantendo o `.env` como fonte única.
 *   Os valores são públicos (apiKey/appId do Firebase web não são segredos).
 * - Versão do SDK fixada = a do `package.json` (`firebase` 11.x). Ao atualizar o pacote, atualizar aqui.
 *
 * As mensagens enviadas pelo backend carregam `notification` + `fcmOptions.link`, então:
 *   - app em background/fechado: o próprio SDK exibe a notificação e abre o link no clique;
 *   - app em foreground: a mensagem cai no `onMessage` do app (toast in-app), sem notificação do SO.
 * Por isso não há `onBackgroundMessage` aqui.
 */
importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js");

const params = new URL(self.location.href).searchParams;

firebase.initializeApp({
  apiKey: params.get("apiKey"),
  projectId: params.get("projectId"),
  messagingSenderId: params.get("messagingSenderId"),
  appId: params.get("appId"),
});

// Necessário para o SDK registrar os handlers de push/clique neste worker.
firebase.messaging();

// Atualiza o worker sem esperar todas as abas fecharem.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
