import { SessionStorageKey, SessionStorageKeys } from "@/shared/constants/storage/session/sessionStorage-keys";

export type SessionStorageState = Partial<Record<SessionStorageKey, unknown | null>>;

export type SessionStorageContextType = {
  getItem: <T = unknown>(key: SessionStorageKey) => T | null;
  setItem: (key: SessionStorageKey, value: unknown, notify?: boolean) => void;
  removeItem: (key: SessionStorageKey, notify?: boolean) => void;
  clear: (notify?: boolean) => void;
  sessionState: SessionStorageState;
  keys: typeof SessionStorageKeys;
};