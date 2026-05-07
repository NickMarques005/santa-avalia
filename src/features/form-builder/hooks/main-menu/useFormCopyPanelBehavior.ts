import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

export const useFormCopyPanelBehavior = () => {
  const formCopyPanel = useGenericToggle(false, "form-copy-panel");

  const openConfigFormCopy = useCallback(() => {
    console.log("Abrindo painel de configuração de cópia");
    formCopyPanel.open();
  }, [formCopyPanel]);

  const closeConfigFormCopy = useCallback(() => {
    console.log("Fechando painel de configuração de cópia");
    formCopyPanel.close();
  }, [formCopyPanel]);

  const toggleConfigFormCopy = useCallback(() => {
    console.log("Alternando painel de configuração de cópia");
    formCopyPanel.toggle();
  }, [formCopyPanel]);

  return {
    formCopyPanel,
    openConfigFormCopy,
    closeConfigFormCopy,
    toggleConfigFormCopy,
  };
};