import { LocalStorageKey, LocalStorageKeys } from "@/shared/constants/storage/local/localStorage-keys";
import { LocalStorageState } from "@/shared/constants/storage/local/localStorage.types";

export type LocalStorageContextType = {
  getItem: <T = unknown>(key: LocalStorageKey | string) => T | null;
  setItem: (key: LocalStorageKey | string, value: unknown, notify?: boolean) => void;
  removeItem: (key: LocalStorageKey | string, notify?: boolean) => void;
  clear: (notify?: boolean) => void;
  localState: LocalStorageState;
  keys: typeof LocalStorageKeys;
};