import useMultiToggle from "@/shared/hooks/toggle/useMultiToggle";

export const useDesktopToggleBehavior = () => {
  const { isOpen, toggle, open, close, closeAll, getTriggerRef, getRefCallback } =
    useMultiToggle();

  // Sem memo: cria o objeto de toggles a cada render (simples e seguro)
  const toggles = {
    menu: {
      toggle: () => toggle("menu"),
      open: () => open("menu"),
      close: () => close("menu"),
      isOpen: isOpen("menu"),
      triggerRef: getTriggerRef("menu"),
      ref: getRefCallback("menu"),
    },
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
    app: {
      toggle: () => toggle("app"),
      open: () => open("app"),
      close: () => close("app"),
      isOpen: isOpen("app"),
      triggerRef: getTriggerRef("app"),
      ref: getRefCallback("app"),
    },
  };

  const handleToggleOption = (key: string) => {
    toggles[key as keyof typeof toggles]?.toggle();
  };

  return {
    toggles,
    handleToggleOption,
    closeAll,
  };
};

export default useDesktopToggleBehavior;