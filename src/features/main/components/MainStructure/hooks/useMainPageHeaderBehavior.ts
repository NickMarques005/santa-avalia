import { useMultiToggle } from "@/shared/hooks/toggle/useMultiToggle";

export type HeaderToggleKeys =
  | "menu"
  | "chat"
  | "notifications"
  | "account"
  | "auth"
  | "awaitingApproval";

export const useMainPageHeaderBehavior = () => {
  const {
    isOpen,
    toggle,
    open,
    close,
    closeAll,
    getTriggerRef,
    getRefCallback,
  } = useMultiToggle();

  const make = (key: HeaderToggleKeys) => ({
    toggle: () => toggle(key),
    open: () => open(key),
    close: () => close(key),
    isOpen: isOpen(key),
    triggerRef: getTriggerRef(key),
    ref: getRefCallback(key),
  });

  return {
    mainMenu: make("menu"),
    chat: make("chat"),
    notifications: make("notifications"),
    account: make("account"),
    auth: make("auth"),
    awaitingApproval: make("awaitingApproval"),
    closeAll,
  };
};
