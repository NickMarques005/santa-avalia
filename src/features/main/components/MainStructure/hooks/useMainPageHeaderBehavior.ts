import { useMultiToggle } from "@/shared/hooks/toggle/useMultiToggle";

export type HeaderToggleKeys =
  | "menu"
  | "chat"
  | "notifications"
  | "account"
  | "auth";

export const useMainPageHeaderBehavior = () => {
  const { isOpen, toggle, open, close, closeAll, getTriggerRef, getRefCallback } =
    useMultiToggle();

  const make = (key: HeaderToggleKeys) => ({
    toggle: () => toggle(key),
    open: () => open(key),
    close: () => close(key),
    isOpen: isOpen(key),
    triggerRef: getTriggerRef(key),         // para leitura do ref
    ref: getRefCallback(key)
  });

  return {
    mainMenu: make("menu"),
    chat: make("chat"),
    notifications: make("notifications"),
    account: make("account"),
    auth: make("auth"),
    closeAll,
  };
};
