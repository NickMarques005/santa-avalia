import React, { useCallback, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import RequestSuccessToast from "@/shared/components/feedback/toast/RequestSuccessToast";
import { SessionStorageKeys } from "@/shared/constants/storage/session/sessionStorage-keys";
import { useSessionStorage } from "@/app/contexts/global/storage/SessionStorageContext";
import { getRouteToastHandler } from "./hooks/useRouteToastHandlers";
import { resourceToastService } from "@/resources/toast/resourceToastService";
import { requestToastService } from "@/resources/toast/requestToastService";
import type { RouteToastPayload } from "./types";
import { useUser } from "@/app/contexts/global/user/UserContext";

// type-guard
const isValidPayload = (obj: unknown): obj is RouteToastPayload => {
  if (typeof obj !== "object" || obj === null) return false;
  const rec = obj as Record<string, unknown>;
  return typeof rec.message === "string" && typeof rec.type === "string";
};

function tryParseMaybeString(v: unknown): unknown {
  if (typeof v === "string") {
    try {
      return JSON.parse(v);
    } catch {
      return v;
    }
  }
  return v;
}

/** fallback renderers */
const showResourceFallback = (payload: RouteToastPayload) => {
  try {
    switch (payload.variant) {
      case "success":
        resourceToastService.success?.({
          title: payload.title ?? "Atualização de recurso",
          message: payload.message,
        });
        break;
      case "error":
        resourceToastService.error?.({
          title: payload.title ?? "Atualização de recurso",
          message: payload.message,
        });
        break;
      case "info":
        resourceToastService.info?.({
          title: payload.title ?? "Atualização de recurso",
          message: payload.message,
        });
        break;
      default:
        resourceToastService.info?.({
          title: payload.title ?? "Atualização de recurso",
          message: payload.message,
        });
    }
  } catch {
    toast(payload.message);
  }
};

const showRequestFallback = (payload: RouteToastPayload) => {
  try {
    if (payload.variant === "error") {
      requestToastService.error(payload.message);
      return;
    }
    if (payload.variant === "success") {
      requestToastService.success(payload.message);
      return;
    }
    toast.custom((t) => <RequestSuccessToast toastId={t.id} message={payload.message} visible={t.visible} />, { duration: 8000 });
  } catch {
    toast(payload.message);
  }
};

const RouteToastListener: React.FC = () => {
  const { getItem, removeItem } = useSessionStorage();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();

  const processPayload = useCallback(
    async (raw: unknown) => {
      if (!raw) return;

      const parsed = tryParseMaybeString(raw);
      if (!isValidPayload(parsed)) return;

      const payload = parsed as RouteToastPayload;

      // se targetPath está setado, só processa quando estamos no caminho alvo
      if (payload.targetPath && payload.targetPath !== location.pathname) {
        return;
      }

      if (!user) {
        console.debug("[RouteToastListener] payload requer auth mas não há sessão ativa.");
        return;
      }

      // tentativa de handler registrado (por handlerName ou tipo)
      const handlerName = payload.handlerName ?? payload.type;
      const handler = getRouteToastHandler(handlerName);

      try {
        if (handler) {
          await Promise.resolve(handler(payload));
        } else {
          // built-in
          switch (payload.type) {
            case "resource":
              showResourceFallback(payload);
              break;
            case "request":
              showRequestFallback(payload);
              break;
            default:
              toast(payload.message);
          }
        }
      } catch (err) {
        console.error("[RouteToastListener] handler error:", err);
      } finally {
        try {
          removeItem(SessionStorageKeys.ROUTE_TOAST);
        } catch (err) {
          console.warn("[RouteToastListener] failed removeItem", err);
        }
      }
    },
    [user, location.pathname, removeItem]
  );

  // on mount & whenever location changes (important: when navigate completes)
  useEffect(() => {
    try {
      const raw = getItem(SessionStorageKeys.ROUTE_TOAST);
      if (!raw) return;
      processPayload(raw);
    } catch (err) {
      console.warn("[RouteToastListener] read error:", err);
    }
  }, [getItem, location.pathname, processPayload]);

  // listen native storage (cross-tab)
  useEffect(() => {
    const onNativeStorage = (e: StorageEvent) => {
      if (e.storageArea !== sessionStorage) return;
      if (e.key !== SessionStorageKeys.ROUTE_TOAST) return;
      processPayload(tryParseMaybeString(e.newValue));
    };
    window.addEventListener("storage", onNativeStorage);
    return () => window.removeEventListener("storage", onNativeStorage);
  }, [processPayload]);

  // same-tab custom event ('app-session-storage')
  useEffect(() => {
    const onAppSession = (ev: Event) => {
      try {
        const custom = ev as CustomEvent<{ key: string | null; newValue: string | null }>;
        const { key, newValue } = custom.detail ?? {};
        if (key !== SessionStorageKeys.ROUTE_TOAST) return;
        processPayload(tryParseMaybeString(newValue));
      } catch (err) {
        console.warn("[RouteToastListener] app-session-storage parse error:", err);
      }
    };
    window.addEventListener("app-session-storage", onAppSession as EventListener);
    return () => window.removeEventListener("app-session-storage", onAppSession as EventListener);
  }, [processPayload]);

  // tratamento para location.state.routeToast (SPA navigate with state)
  useEffect(() => {
    try {
      const maybe = (location.state as unknown as { routeToast?: unknown })?.routeToast;
      if (!maybe) return;
      processPayload(tryParseMaybeString(maybe));
    } catch {
      // noop
    }
  }, [location, processPayload, navigate]);

  return null;
};

export default RouteToastListener;