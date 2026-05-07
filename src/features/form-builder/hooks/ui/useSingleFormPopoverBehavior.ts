import { useCallback } from "react";
import { format, isValid, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useAppNavigation } from "@/shared/hooks/navigation/nav-types/useAppNavigation";

interface UseSingleFormPopoverBehaviorArgs {
  onClose: () => void;
}

export const useSingleFormPopoverBehavior = ({
  onClose,
}: UseSingleFormPopoverBehaviorArgs) => {
  const { hardNavigateToFormBuilder } = useAppNavigation();

  const handleExitForm = useCallback(() => {
    // Fechar o popover
    onClose();

    // Navegar para a lista de formulários
    hardNavigateToFormBuilder();

    //resourceToast.info({title: "Formulário", message: "Você saiu do formulário"});
  }, [onClose]);

  const formatDate = useCallback((date: Date | string): string => {
    try {
      const dateObj = typeof date === "string" ? parseISO(date) : date;

      if (!isValid(dateObj)) {
        return "Data inválida";
      }

      return format(dateObj, "dd 'de' MMMM 'de' yyyy 'às' HH:mm", {
        locale: ptBR,
      });
    } catch (error) {
      console.error("Erro ao formatar data:", error);
      return "Data inválida";
    }
  }, []);

  return {
    handleExitForm,
    formatDate,
  };
};
