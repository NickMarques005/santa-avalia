import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

// Hook para gerenciar o comportamento do sidebar de importação de questões
export const useImportQuestionsSidebarBehavior = () => {
  const sidebar = useGenericToggle(false, "import-questions-sidebar");

  const openSidebar = useCallback(() => {
    console.log("[ImportQuestionsSidebar] Abrindo sidebar de importação");
    sidebar.open();
  }, [sidebar]);

  const closeSidebar = useCallback(() => {
    console.log("[ImportQuestionsSidebar] Fechando sidebar de importação");
    sidebar.close();
  }, [sidebar]);

  const toggleSidebar = useCallback(() => {
    console.log("[ImportQuestionsSidebar] Alternando visibilidade do sidebar");
    sidebar.toggle();
  }, [sidebar]);

  return {
    isOpen: sidebar.isOpen,
    openSidebar,
    closeSidebar,
    toggleSidebar,
  };
};