// src/layouts/default/hooks/useDefaultToggleBehavior.ts
import useMultiToggle from "@/shared/hooks/toggle/useMultiToggle";

export const useDefaultToggleBehavior = () => {
  const {
    isOpen,
    toggle,
    open,
    close,
    closeAll,
    getTriggerRef,
    getRefCallback,
  } = useMultiToggle();

  const toggles = {
    chat: {
      toggle: () => toggle("chat"),
      open: () => open("chat"),
      close: () => close("chat"),
      isOpen: isOpen("chat"),
      triggerRef: getTriggerRef("chat"),
      ref: getRefCallback("chat"),
    },
    notifications: {
      toggle: () => toggle("notifications"),
      open: () => open("notifications"),
      close: () => close("notifications"),
      isOpen: isOpen("notifications"),
      triggerRef: getTriggerRef("notifications"),
      ref: getRefCallback("notifications"),
    },
    account: {
      toggle: () => toggle("account"),
      open: () => open("account"),
      close: () => close("account"),
      isOpen: isOpen("account"),
      triggerRef: getTriggerRef("account"),
      ref: getRefCallback("account"),
    },
    awaitingApproval: {
      toggle: () => toggle("awaitingApproval"),
      open: () => open("awaitingApproval"),
      close: () => close("awaitingApproval"),
      isOpen: isOpen("awaitingApproval"),
      triggerRef: getTriggerRef("awaitingApproval"),
      ref: getRefCallback("awaitingApproval"),
    },
    auth: {
      toggle: () => toggle("auth"),
      open: () => open("auth"),
      close: () => close("auth"),
      isOpen: isOpen("auth"),
      triggerRef: getTriggerRef("auth"),
      ref: getRefCallback("auth"),
    },
  };

  const handleToggleOption = (key: keyof typeof toggles | string) => {
    toggles[key as keyof typeof toggles]?.toggle?.();
  };

  return {
    toggles,
    handleToggleOption,
    closeAll,
  };
};

export default useDefaultToggleBehavior;
