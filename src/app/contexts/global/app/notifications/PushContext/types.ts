import type { PushTestResult } from "@/features/notifications/services/push/pushDevice.api";

export type PushPermissionState = NotificationPermission | "unsupported";

export type PushEnableResult =
  | { ok: true }
  | { ok: false; reason: "unsupported" | "denied" | "dismissed" | "not-configured" | "error" };

export interface PushContextType {
  /** O navegador expõe as APIs de Web Push (service worker + Push + Notification). */
  supported: boolean;
  /** iOS/Safari fora da Tela de Início: push só existe depois de instalar o PWA. */
  needsInstall: boolean;
  permission: PushPermissionState;
  /** Este navegador está registrado no back para receber push. */
  isRegistered: boolean;
  isBusy: boolean;
  /** Precisa ser chamado a partir de um gesto do usuário (o browser exige para pedir permissão). */
  enable: () => Promise<PushEnableResult>;
  /** Desativa neste dispositivo (a permissão do navegador continua concedida). */
  disable: () => Promise<void>;
  sendTest: () => Promise<PushTestResult>;
}

export interface PushProviderProps {
  children: React.ReactNode;
}
