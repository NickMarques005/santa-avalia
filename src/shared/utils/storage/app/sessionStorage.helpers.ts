import { SessionStorageKey } from "@/shared/constants/storage/session/sessionStorage-keys";
import { safeParse } from "../../serialization";

const isBrowser = typeof window !== "undefined" && typeof sessionStorage !== "undefined";

/**
 * Dispatcha um evento custom 'app-session-storage' para notificar listeners na MESMA aba.
 * (O evento 'storage' não é disparado na mesma aba que escreveu.)
 */
const dispatchSessionEvent = (key: string, newValue: string | null) => {
  if (!isBrowser) return;
  try {
    window.dispatchEvent(new CustomEvent("app-session-storage", { detail: { key, newValue } }));
  } catch {
    // noop
  }
};

export const sessionStorageSet = (key: SessionStorageKey, value: unknown, notify = true) => {
  if (!isBrowser) return;
  try {
    const serialized = JSON.stringify(value);
    sessionStorage.setItem(key, serialized);
    if (notify) dispatchSessionEvent(key, serialized);
  } catch (err) {
    console.warn("Falha na configuração do sessionStorage: ", err);
    // fallback: tentar armazenar como string simples se JSON.stringify falhar
    try {
      const fallback = String(value);
      sessionStorage.setItem(key, fallback);
      if (notify) dispatchSessionEvent(key, fallback);
    } catch (e) {
      console.warn(`sessionStorage set falhou para a chave ${key}:`, e);
    }
  }
};

export const sessionStorageGet = <T = unknown>(key: SessionStorageKey): T | null => {
  if (!isBrowser) return null;
  try {
    const raw = sessionStorage.getItem(key);
    return safeParse<T>(raw);
  } catch {
    return null;
  }
};

export const sessionStorageRemove = (key: SessionStorageKey, notify = true) => {
  if (!isBrowser) return;
  try {
    sessionStorage.removeItem(key);
    if (notify) dispatchSessionEvent(key, null);
  } catch (err) {
    console.warn(`Houve um problema ao remover item ${key} de sessionStorage: `, err);
  }
};

export const sessionStorageClear = (notify = true) => {
  if (!isBrowser) return;
  try {
    sessionStorage.clear();
    if (notify) dispatchSessionEvent(null as unknown as string, null);
  } catch (err) {
    console.warn("Falha ao limpar sessionStorage:", err);
  }
};