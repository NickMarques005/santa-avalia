
import { format, parseISO, isYesterday, isToday } from "date-fns";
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

/**
 * Formata uma string ISO para a Label da data específica
 */
export const getDateLabel = (isoString: string) => {
    const date = parseISO(isoString);
    if (isToday(date)) return "Hoje";
    if (isYesterday(date)) return "Ontem";
    return format(date, "dd 'de' MMMM", { locale: ptBR });
  };