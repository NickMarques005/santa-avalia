import { makeRequest } from "@/resources/api/MakeRequest";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";

export interface PushDevice {
  id: string;
  deviceName: string;
  deviceType: "desktop" | "mobile";
  lastSeenAt: string;
  createdAt: string;
}

export interface PushTestResult {
  attempted: number;
  sent: number;
  failed: number;
  deactivated: number;
  transientFailures: number;
}

// Prefixo "notifications" — invalidar ["notifications"] também atualiza a lista de dispositivos.
export const PUSH_DEVICES_QUERY_KEY = ["notifications", "push-devices"] as const;

/** Idempotente por token; o back reatribui o dono se o token era de outro usuário neste navegador. */
export const registerPushDeviceApi = (token: string) =>
  makeRequest<Response<PushDevice>>({
    endpoint: NOTIFICATION_ENDPOINTS.PUSH_DEVICES,
    method: "POST",
    data: { token },
  });

// POST (não DELETE com token na URL): o token não deve aparecer em logs/histórico.
export const unregisterPushDeviceApi = (token: string) =>
  makeRequest<Response<null>>({
    endpoint: NOTIFICATION_ENDPOINTS.PUSH_UNREGISTER,
    method: "POST",
    data: { token },
  });

export const removePushDeviceApi = (id: string) =>
  makeRequest<Response<null>>({
    endpoint: NOTIFICATION_ENDPOINTS.PUSH_DEVICE(id),
    method: "DELETE",
  });

export const sendTestPushApi = () =>
  makeRequest<Response<PushTestResult>>({
    endpoint: NOTIFICATION_ENDPOINTS.PUSH_TEST,
    method: "POST",
  });

export function useGetPushDevices(opts?: { enabled?: boolean }) {
  return useRequestQuery<Response<PushDevice[]>>(
    [...PUSH_DEVICES_QUERY_KEY],
    { endpoint: NOTIFICATION_ENDPOINTS.PUSH_DEVICES, method: "GET" },
    {
      enabled: opts?.enabled ?? true,
      staleTime: 1000 * 60,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  );
}
