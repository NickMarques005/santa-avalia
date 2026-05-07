import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { LocalStorageContext } from "./LocalStorageContext";
import { LocalStorageKey, LocalStorageKeys } from "@/shared/constants/storage/local/localStorage-keys";
import {
    localStorageClear,
    localStorageGet,
    localStorageRemove,
    localStorageSet
} from "@/shared/utils/storage/app/localStorage.helpers";
import { LocalStorageState } from "@/shared/constants/storage/local/localStorage.types";

interface LocalStorageProviderProps {
    children: ReactNode;
}

export const LocalStorageProvider = ({ children }: LocalStorageProviderProps) => {
    const isBrowser = typeof window !== "undefined" && typeof localStorage !== "undefined";
    const keysArray = useMemo(() => Object.values(LocalStorageKeys) as LocalStorageKey[], []);

    const [localState, setLocalState] = useState<LocalStorageState>({});

    // Inicializa o estado com os valores do localStorage
    useEffect(() => {
        if (!isBrowser) return;

        const state: LocalStorageState = {};
        keysArray.forEach((k) => {
            state[k] = localStorageGet(k);
        });

        // Carrega também chaves dinâmicas
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!key) continue;
            if (!(key in state)) {
                try {
                    state[key] = JSON.parse(localStorage.getItem(key) as string);
                } catch {
                    state[key] = localStorage.getItem(key);
                }
            }
        }

        setLocalState(state);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isBrowser]);

    const setItem = useCallback(
        (key: LocalStorageKey | string, value: unknown, notify = true) => {
            if (!isBrowser) return;
            try {
                localStorageSet(key, value, notify);
                setLocalState((prev) => ({ ...(prev ?? {}), [key]: value }));
            } catch (err) {
                console.warn("localStorage set falhou:", key, err);
            }
        },
        [isBrowser]
    );

    const getItem = useCallback(
        <T = unknown>(key: LocalStorageKey | string): T | null => {
            if (!isBrowser) return null;
            return localStorageGet<T>(key);
        },
        [isBrowser]
    );

    const removeItem = useCallback(
        (key: LocalStorageKey | string, notify = true) => {
            if (!isBrowser) return;
            try {
                localStorageRemove(key, notify);
                setLocalState((prev) => {
                    const copy = { ...(prev ?? {}) };
                    delete copy[key];
                    return copy;
                });
            } catch (err) {
                console.warn("localStorage remove falhou:", key, err);
            }
        },
        [isBrowser]
    );

    const clear = useCallback(
        (notify = true) => {
            if (!isBrowser) return;
            try {
                localStorageClear(notify);
                setLocalState({});
            } catch (err) {
                console.warn("localStorage clear falhou:", err);
            }
        },
        [isBrowser]
    );

    // Listen native 'storage' events (other tabs/windows)
    useEffect(() => {
        if (!isBrowser) return;

        const onNativeStorage = (e: StorageEvent) => {
            if (e.storageArea !== localStorage) return;
            setLocalState((prev) => {
                const copy = { ...(prev ?? {}) };
                if (e.key === null) {
                    return {};
                }
                try {
                    copy[e.key] = e.newValue ? JSON.parse(e.newValue) : null;
                } catch {
                    copy[e.key] = e.newValue;
                }
                return copy;
            });
        };

        window.addEventListener("storage", onNativeStorage);
        return () => window.removeEventListener("storage", onNativeStorage);
    }, [isBrowser]);

    // Listen custom same-tab event 'app-local-storage'
    useEffect(() => {
        if (!isBrowser) return;

        const onAppLocal = (ev: Event) => {
            const custom = ev as CustomEvent<{ key: string | null; newValue: string | null }>;
            const { key, newValue } = custom.detail ?? {};
            setLocalState((prev) => {
                const copy = { ...(prev ?? {}) };
                if (!key) {
                    return {};
                }
                try {
                    copy[key] = newValue ? JSON.parse(newValue) : null;
                } catch {
                    copy[key] = newValue;
                }
                return copy;
            });
        };

        window.addEventListener("app-local-storage", onAppLocal as EventListener);
        return () => window.removeEventListener("app-local-storage", onAppLocal as EventListener);
    }, [isBrowser]);

    const contextValue = useMemo(
        () => ({
            getItem,
            setItem,
            removeItem,
            clear,
            localState,
            keys: LocalStorageKeys,
        }),
        [getItem, setItem, removeItem, clear, localState]
    );

    return (
        <LocalStorageContext.Provider value={contextValue}>
            {children}
        </LocalStorageContext.Provider>
    );
};