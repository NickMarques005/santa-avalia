import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

export const useFormCopyPanelBehavior = () => {
  const formCopyPanel = useGenericToggle(false, "form-copy-panel");

  const openConfigFormCopy = useCallback(() => {
    formCopyPanel.open();
  }, [formCopyPanel]);

  const closeConfigFormCopy = useCallback(() => {
    formCopyPanel.close();
  }, [formCopyPanel]);

  const toggleConfigFormCopy = useCallback(() => {
    formCopyPanel.toggle();
  }, [formCopyPanel]);

  return {
    formCopyPanel,
    openConfigFormCopy,
    closeConfigFormCopy,
    toggleConfigFormCopy,
  };
};