import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";

// Hook para gerenciar o comportamento do sidebar de importação de questões
export const useImportQuestionsSidebarBehavior = () => {
  const sidebar = useGenericToggle(false, "import-questions-sidebar");

  const openSidebar = useCallback(() => {
    sidebar.open();
  }, [sidebar]);

  const closeSidebar = useCallback(() => {
    sidebar.close();
  }, [sidebar]);

  const toggleSidebar = useCallback(() => {
    sidebar.toggle();
  }, [sidebar]);

  return {
    isOpen: sidebar.isOpen,
    openSidebar,
    closeSidebar,
    toggleSidebar,
  };
};