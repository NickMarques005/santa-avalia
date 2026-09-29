import { useCallback } from "react";
import { useSessionStorage } from "@/app/contexts/global/storage/SessionStorageContext";
import { SessionStorageKeys } from "@/shared/constants/storage/session/sessionStorage-keys";
import type { RouteToastPayload } from "@/app/router/route-components/RouteToastListener/types";

// Mesma API de useRequestToast, mas para toasts disparados logo antes de um
// hardNavigate (window.location.href) — o reload mata o estado do
// react-hot-toast antes dele aparecer. Aqui o toast é enfileirado no
// sessionStorage e exibido pelo RouteToastListener assim que a página de
// destino montar.
export const useRouteToast = () => {
  const { setItem } = useSessionStorage();

  const queue = useCallback(
    (variant: "success" | "error", message: string) => {
      const payload: RouteToastPayload = { type: "request", variant, message };
      setItem(SessionStorageKeys.ROUTE_TOAST, payload);
    },
    [setItem],
  );

  const success = useCallback((message: string) => queue("success", message), [queue]);
  const error = useCallback((message: string) => queue("error", message), [queue]);

  return { success, error };
};
