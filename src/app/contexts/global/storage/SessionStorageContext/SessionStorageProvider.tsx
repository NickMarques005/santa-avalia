// src/shared/contexts/session/SessionStorageProvider.tsx
import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { SessionStorageContext } from "./SessionStorageContext";
import {
  SessionStorageKey,
  SessionStorageKeys,
} from "@/shared/constants/storage/session/sessionStorage-keys";
import {
  sessionStorageClear,
  sessionStorageGet,
  sessionStorageRemove,
  sessionStorageSet
} from "@/shared/utils/storage/app/sessionStorage.helpers";

type SessionStorageState = Partial<Record<SessionStorageKey, unknown | null>>;

interface SessionStorageProviderProps {
  children: ReactNode;
}

export const SessionStorageProvider = ({ children }: SessionStorageProviderProps) => {
  const isBrowser = typeof window !== "undefined" && typeof sessionStorage !== "undefined";
  const keysArray = useMemo(() => Object.values(SessionStorageKeys) as SessionStorageKey[], []);

  const [sessionState, setSessionState] = useState<SessionStorageState>({});

  useEffect(() => {
    if (!isBrowser) return;

    const state: SessionStorageState = {};
    keysArray.forEach((k) => {
      state[k] = sessionStorageGet(k);
    });

    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (!key) continue;
      if (!(key in state)) {
        try {
          state[key as SessionStorageKey] = JSON.parse(sessionStorage.getItem(key) as string);
        } catch {
          state[key as SessionStorageKey] = sessionStorage.getItem(key);
        }
      }
    }

    setSessionState(state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBrowser]);

  const setItem = useCallback(
    (key: SessionStorageKey, value: unknown, notify = true) => {
      if (!isBrowser) return;
      try {
        sessionStorageSet(key, value, notify);
        setSessionState((prev) => ({ ...(prev ?? {}), [key]: value }));
      } catch (err) {
        console.warn("sessionStorage set falhou:", key, err);
      }
    },
    [isBrowser]
  );

  const getItem = useCallback(
    <T = unknown>(key: SessionStorageKey): T | null => {
      if (!isBrowser) return null;
      return sessionStorageGet<T>(key);
    },
    [isBrowser]
  );

  const removeItem = useCallback(
    (key: SessionStorageKey, notify = true) => {
      if (!isBrowser) return;
      try {
        sessionStorageRemove(key, notify);
        setSessionState((prev) => {
          const copy = { ...(prev ?? {}) };
          delete copy[key];
          return copy;
        });
      } catch (err) {
        console.warn("sessionStorage remove falhou:", key, err);
      }
    },
    [isBrowser]
  );

  const clear = useCallback(
    (notify = true) => {
      if (!isBrowser) return;
      try {
        sessionStorageClear(notify);
        setSessionState({});
      } catch (err) {
        console.warn("sessionStorage clear falhou:", err);
      }
    },
    [isBrowser]
  );

  // Listen native 'storage' events (other tabs/windows)
  useEffect(() => {
    if (!isBrowser) return;

    const onNativeStorage = (e: StorageEvent) => {
      if (e.storageArea !== sessionStorage) return;
      setSessionState((prev) => {
        const copy = { ...(prev ?? {}) };
        if (e.key === null) {
          // clear
          return {};
        }
        // try parse JSON, fallback to raw string
        try {
          copy[e.key as SessionStorageKey] = e.newValue ? JSON.parse(e.newValue) : null;
        } catch {
          copy[e.key as SessionStorageKey] = e.newValue;
        }
        return copy;
      });
    };

    window.addEventListener("storage", onNativeStorage);
    return () => window.removeEventListener("storage", onNativeStorage);
  }, [isBrowser]);

  // Listen custom same-tab event 'app-session-storage' (dispatched by helpers)
  useEffect(() => {
    if (!isBrowser) return;

    const onAppSession = (ev: Event) => {
      const custom = ev as CustomEvent<{ key: string | null; newValue: string | null }>;
      const { key, newValue } = custom.detail ?? {};
      setSessionState((prev) => {
        const copy = { ...(prev ?? {}) };
        if (!key) {
          return {};
        }
        try {
          copy[key as SessionStorageKey] = newValue ? JSON.parse(newValue) : null;
        } catch {
          copy[key as SessionStorageKey] = newValue;
        }
        return copy;
      });
    };

    window.addEventListener("app-session-storage", onAppSession as EventListener);
    return () => window.removeEventListener("app-session-storage", onAppSession as EventListener);
  }, [isBrowser]);

  const contextValue = useMemo(
    () => ({
      getItem,
      setItem,
      removeItem,
      clear,
      sessionState,
      keys: SessionStorageKeys,
    }),
    [getItem, setItem, removeItem, clear, sessionState]
  );

  return (
    <SessionStorageContext.Provider value={contextValue}>
      {children}
    </SessionStorageContext.Provider>);
};