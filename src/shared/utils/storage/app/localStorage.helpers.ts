import { LocalStorageKey } from "@/shared/constants/storage/local/localStorage-keys";

export const localStorageSet = (key: LocalStorageKey, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // swallow — storage pode falhar em ambientes restritos
    console.warn("localStorage set falhou: ", key, e);
  }
};

export const localStorageGet = <T = unknown>(key: LocalStorageKey): T | null => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

export const localStorageRemove = (key: LocalStorageKey) => {
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.warn(`Houve um problema ao remover item ${key} de localStorage: `, err);
  }
};