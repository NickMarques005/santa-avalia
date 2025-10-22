import { useState, useMemo, RefObject } from "react";
import { useRefStore } from "../ui/store/useRefStore";

type ToggleKey = string;

export interface ToggleHandlers {
  isOpen: boolean;
  toggle: () => void;
  open: () => void;
  close: () => void;
  triggerRef: RefObject<HTMLElement>;
  ref: (element: HTMLElement | null) => void;
}

export type UseToggleManagerReturn = Record<ToggleKey, ToggleHandlers>;

export function useToggleManager(keys: ToggleKey[]): UseToggleManagerReturn {
  const [states, setStates] = useState<Record<ToggleKey, boolean>>(() => {
    const initialState: Record<ToggleKey, boolean> = {};
    keys.forEach((key) => {
      initialState[key] = false;
    });
    return initialState;
  });

  const refStore = useRefStore();

  // Cria handlers para cada key
  const handlers = useMemo(() => {
    const result: UseToggleManagerReturn = {} as UseToggleManagerReturn;

    keys.forEach((key) => {
      result[key] = {
        isOpen: states[key] ?? false,
        toggle: () => setStates((prev) => ({ ...prev, [key]: !prev[key] })),
        open: () => setStates((prev) => ({ ...prev, [key]: true })),
        close: () => setStates((prev) => ({ ...prev, [key]: false })),
        triggerRef: refStore.getTriggerRef(key),
        ref: refStore.getRefCallback(key),
      };
    });

    return result;
  }, [keys, states, refStore]);

  return handlers;
}