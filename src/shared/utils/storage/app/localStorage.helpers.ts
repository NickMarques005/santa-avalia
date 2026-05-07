// src/shared/utils/storage/app/localStorage.helpers.ts

import { LocalStorageKey } from "@/shared/constants/storage/local/localStorage-keys";

export const localStorageSet = (
  key: LocalStorageKey | string,
  value: unknown,
  notify = true,
) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));

    if (notify && typeof window !== "undefined") {
      // Dispatch custom event for same-tab reactivity
      window.dispatchEvent(
        new CustomEvent("app-local-storage", {
          detail: { key, newValue: JSON.stringify(value) },
        }),
      );
    }
  } catch (e) {
    console.warn("localStorage set falhou: ", key, e);
  }
};

export const localStorageGet = <T = unknown>(
  key: LocalStorageKey | string,
): T | null => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

export const localStorageRemove = (
  key: LocalStorageKey | string,
  notify = true,
) => {
  try {
    localStorage.removeItem(key);

    if (notify && typeof window !== "undefined") {
      // Dispatch custom event for same-tab reactivity
      window.dispatchEvent(
        new CustomEvent("app-local-storage", {
          detail: { key, newValue: null },
        }),
      );
    }
  } catch (err) {
    console.warn(
      `Houve um problema ao remover item ${key} de localStorage: `,
      err,
    );
  }
};

export const localStorageClear = (notify = true) => {
  try {
    localStorage.clear();

    if (notify && typeof window !== "undefined") {
      // Dispatch custom event for same-tab reactivity
      window.dispatchEvent(
        new CustomEvent("app-local-storage", {
          detail: { key: null, newValue: null },
        }),
      );
    }
  } catch (err) {
    console.warn("Houve um problema ao limpar localStorage: ", err);
  }
};
