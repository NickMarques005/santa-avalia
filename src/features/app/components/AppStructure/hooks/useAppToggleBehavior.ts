import useMultiToggle from "@/shared/hooks/toggle/useMultiToggle";

export const useAppToggleBehavior = () => {
  const { isOpen, toggle, open, close, closeAll, getTriggerRef, getRefCallback } =
    useMultiToggle();

  const toggles = {
    menu: {
      toggle: () => toggle("menu"),
      open: () => open("menu"),
      close: () => close("menu"),
      isOpen: isOpen("menu"),
      triggerRef: getTriggerRef("menu"),
      ref: getRefCallback("menu"),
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
    public: {
      toggle: () => toggle("public"),
      open: () => open("public"),
      close: () => close("public"),
      isOpen: isOpen("public"),
      triggerRef: getTriggerRef("public"),
      ref: getRefCallback("public"),
    },
  };

  const handleToggleOption = (key: string) => {
    toggles[key as keyof typeof toggles]?.toggle();
  };

  return {
    toggles,
    handleToggleOption,
    // Estável (useCallback) — dá pra repassar no contexto do layout sem re-renderizar as rotas.
    open,
    closeAll,
  };
};

export default useAppToggleBehavior;