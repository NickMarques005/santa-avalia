import { useCallback, useState } from "react";
import { FormSelectionTabType } from "@/features/form-builder/constants/importQuestionTab.options";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

// Hook para gerenciar o comportamento do painel de seleção de formulário para importação
export const useFormSelectionPanelBehavior = () => {
  const importQuestionPanel = useGenericToggle(false, "form-selection-panel");

  const [activeTab, setActiveTab] = useState<FormSelectionTabType>("recent");
  const [searchQuery, setSearchQuery] = useState("");

  const openFormSelectionPanel = useCallback(() => {
    importQuestionPanel.open();
  }, [importQuestionPanel]);

  const closeFormSelectionPanel = useCallback(() => {
    importQuestionPanel.close();
  }, [importQuestionPanel]);

  const handleSetActiveTab = useCallback((tab: FormSelectionTabType) => {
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
