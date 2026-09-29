import { useCallback } from "react";
import { format, isValid, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

export const useSingleFormPopoverBehavior = () => {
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
    formatDate,
  };
};
