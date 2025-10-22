import { RefObject } from "react";

export type RefStoreKey = string;

export interface RefStore {
  ensureRef: (key: RefStoreKey) => RefObject<HTMLElement>;
  ensureCallback: (key: RefStoreKey) => (element: HTMLElement | null) => void;
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => Record<RefStoreKey, RefObject<HTMLElement>>;
  getAllRefs: () => Record<RefStoreKey, RefObject<HTMLElement>>;
  clearRef: (key: RefStoreKey) => void;
  clearAll: () => void;
}