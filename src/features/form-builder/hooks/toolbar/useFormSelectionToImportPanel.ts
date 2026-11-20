import { useCallback } from "react";
import { useBuilderFormSelection } from "../../contexts/BuilderFormSelectionContext/useBuilderFormSelection";

// Hook simplificado para uso no Form Toolbar de ações
// Expõe apenas a ação de abrir o painel
export const useFormSelectionToImportPanel = () => {
  const { state, actions } = useBuilderFormSelection();

  const openFormSelectionPanel = useCallback(() => {
    actions.openPanel();
  }, [actions]);

  return {
    openFormSelectionPanel,
    isImportPanelOpen: state.panel.isOpen,
  };
};