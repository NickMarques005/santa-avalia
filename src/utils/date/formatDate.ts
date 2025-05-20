import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

/**
 * Formata uma data ISO string para o formato:
 * *Dia da semana*, *dia* de *mês* de *ano* - às *horário*
 */
export const formatFullDateTime = (dateString: string): string => {
    const date = new Date(dateString);
    return format(date, "EEEE, dd 'de' MMMM 'de' yyyy '", {
        locale: ptBR,
    });
};

/**
 * Formata uma string ISO para hora no formato HH:mm
 */
export const formatHourFromISOString = (dateString: string): string => {
    const date = new Date(dateString);
    return format(date, "HH:mm");
};