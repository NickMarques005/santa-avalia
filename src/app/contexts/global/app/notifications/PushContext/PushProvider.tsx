import { useCallback, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useSocket } from "../../realtime/SocketContext";
import { notificationToastService } from "@/resources/toast/notificationToastService";
import {
  isPushApiAvailable,
  onForegroundMessage,
  requestPushToken,
} from "@/resources/firebase/services/FirebaseMessagingService";
import {
  PUSH_DEVICES_QUERY_KEY,
  registerPushDeviceApi,
  sendTestPushApi,
  type PushTestResult,
} from "@/features/notifications/services/push/pushDevice.api";
import { unregisterStoredPushDevice } from "@/features/notifications/services/push/pushRegistration.service";
import {
  PUSH_REGISTRATION_REFRESH_MS,
  isPushDisabledByUser,
  readStoredPushRegistration,
  setPushDisabledByUser,
  writeStoredPushRegistration,
} from "@/features/notifications/helpers/pushRegistrationStorage.helpers";
import { isIosDevice, isStandaloneDisplayMode } from "@/features/notifications/helpers/pushEnvironment.helpers";
import { PushContext } from "./PushContext";
import type { PushContextType, PushEnableResult, PushPermissionState, PushProviderProps } from "./types";

const readPermission = (): PushPermissionState =>
  typeof Notification === "undefined" ? "unsupported" : Notification.permission;

const EMPTY_TEST_RESULT: PushTestResult = { attempted: 0, sent: 0, failed: 0, deactivated: 0, transientFailures: 0 };

export const PushProvider = ({ children }: PushProviderProps) => {
  const queryClient = useQueryClient();
  const { socket } = useSocket();
  const { user } = useUser();
  const userId = user?.id;

  const supported = useMemo(() => isPushApiAvailable(), []);
  const needsInstall = useMemo(() => isIosDevice() && !isStandaloneDisplayMode(), []);
  const [permission, setPermission] = useState<PushPermissionState>(readPermission);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  /**
   * Obtém o token FCM (sem prompt — só chamado com permissão já concedida) e registra no back,
   * no máx. 1×/semana por navegador/usuário (o back é idempotente por token e reatribui o dono
   * se outro usuário usar o mesmo navegador).
   */
  const syncRegistration = useCallback(
    async (options: { force?: boolean } = {}): Promise<"ok" | "not-configured"> => {
      if (!userId) return "not-configured";

      const token = await requestPushToken();
      if (!token) return "not-configured";

      const stored = readStoredPushRegistration();
      const isFresh =
        !!stored &&
        stored.token === token &&
        stored.userId === userId &&
        Date.now() - stored.registeredAt < PUSH_REGISTRATION_REFRESH_MS;

      if (!isFresh || options.force) {
        const response = await registerPushDeviceApi(token);
        writeStoredPushRegistration({ token, userId, registeredAt: Date.now(), deviceId: response.data?.id });
        void queryClient.invalidateQueries({ queryKey: [...PUSH_DEVICES_QUERY_KEY] });
      }

      setIsRegistered(true);
      return "ok";
    },
    [userId, queryClient],
  );

  // Auto-registro silencioso: só com permissão já concedida e sem o usuário ter desativado push aqui.
  useEffect(() => {
    if (!supported || !userId || permission !== "granted" || isPushDisabledByUser()) return;
    syncRegistration().catch((error) => console.error("Erro ao registrar o dispositivo para push:", error));
  }, [supported, userId, permission, syncRegistration]);

  // O usuário pode revogar/conceder a permissão nas configurações do navegador com o app aberto.
  useEffect(() => {
    if (!supported || !navigator.permissions?.query) return;

    let status: PermissionStatus | null = null;
    let cancelled = false;
    const handleChange = () => {
      const next = readPermission();
      setPermission(next);
      if (next !== "granted") setIsRegistered(false);
    };

    navigator.permissions
      .query({ name: "notifications" })
      .then((result) => {
        if (cancelled) return;
        status = result;
        result.addEventListener("change", handleChange);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      status?.removeEventListener("change", handleChange);
    };
  }, [supported]);

  // App em foreground: o FCM NÃO mostra notificação do SO — entrega aqui. O toast normal vem do
  // evento de socket (`notification:new`); só mostramos o toast por aqui se o socket estiver fora
  // (senão haveria toast duplicado) ou se for o push de teste (que não gera registro in-app).
  useEffect(() => {
    if (!isRegistered) return;

    let cancelled = false;
    let unsubscribe: () => void = () => {};

    onForegroundMessage((payload) => {
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });

      const isTest = payload.data?.type === "test";
      if (isTest || !socket?.connected) {
        const text = payload.notification?.body ?? payload.notification?.title;
        if (text) notificationToastService.notify(text);
      }
    })
      .then((unsub) => {
        if (cancelled) unsub();
        else unsubscribe = unsub;
      })
      .catch((error) => console.error("Erro ao escutar mensagens push em foreground:", error));

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [isRegistered, queryClient, socket]);

  const enable = useCallback(async (): Promise<PushEnableResult> => {
    if (!supported) return { ok: false, reason: "unsupported" };

    setIsBusy(true);
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result !== "granted") return { ok: false, reason: result === "denied" ? "denied" : "dismissed" };

      setPushDisabledByUser(false);
      const status = await syncRegistration({ force: true });
      return status === "ok" ? { ok: true } : { ok: false, reason: "not-configured" };
    } catch (error) {
      console.error("Erro ao ativar notificações push:", error);
      return { ok: false, reason: "error" };
    } finally {
      setIsBusy(false);
    }
  }, [supported, syncRegistration]);

  const disable = useCallback(async () => {
    setIsBusy(true);
    try {
      setPushDisabledByUser(true);
      await unregisterStoredPushDevice();
      setIsRegistered(false);
      void queryClient.invalidateQueries({ queryKey: [...PUSH_DEVICES_QUERY_KEY] });
    } finally {
      setIsBusy(false);
    }
  }, [queryClient]);

  const sendTest = useCallback(async (): Promise<PushTestResult> => {
    const response = await sendTestPushApi();
    return response.data ?? EMPTY_TEST_RESULT;
  }, []);

  const value = useMemo<PushContextType>(
    () => ({ supported, needsInstall, permission, isRegistered, isBusy, enable, disable, sendTest }),
    [supported, needsInstall, permission, isRegistered, isBusy, enable, disable, sendTest],
  );

  return <PushContext.Provider value={value}>{children}</PushContext.Provider>;
};
