import { useCallback, useState } from "react";
import { FormSelectionTabType } from "@/shared/constants/options/tabs/form-builder/importQuestionTab.options";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

// Hook para gerenciar o comportamento do painel de seleção de formulário para importação
export const useFormSelectionPanelBehavior = () => {
  const importQuestionPanel = useGenericToggle(false, "form-selection-panel");

  const [activeTab, setActiveTab] = useState<FormSelectionTabType>("recent");
  const [searchQuery, setSearchQuery] = useState("");

  const openFormSelectionPanel = useCallback(() => {
    console.log("Abrindo painel de atalhos");
    importQuestionPanel.open();
  }, [importQuestionPanel]);

  const closeFormSelectionPanel = useCallback(() => {
    console.log("Fechando painel de atalhos");
    importQuestionPanel.close();
  }, [importQuestionPanel]);

  const handleSetActiveTab = useCallback((tab: FormSelectionTabType) => {
    console.log(`[FormSelection] Mudando para tab: ${tab}`);
    setActiveTab(tab);
    setSearchQuery("");
  }, []);

  const handleSetSearchQuery = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  return {
    isOpen: importQuestionPanel.isOpen,
    activeTab,
    searchQuery,

    openFormSelectionPanel,
    closeFormSelectionPanel,
    setActiveTab: handleSetActiveTab,
    setSearchQuery: handleSetSearchQuery,
  };
};
