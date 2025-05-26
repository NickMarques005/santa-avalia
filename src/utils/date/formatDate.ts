
import { format, parseISO, isYesterday, isToday } from "date-fns";
import { ptBR } from "date-fns/locale";

/**
 * Formata uma data ISO string para o formato:
 * *Dia da semana*, *dia* de *mês* de *ano* - às *horário*
 */
export const formatFullDateTime = (dateString: string): string => {
    const date = parseISO(dateString);
    return format(date, "EEEE, dd 'de' MMMM 'de' yyyy", {
        locale: ptBR,
    });
};

/**
 * Formata uma string ISO para hora no formato HH:mm
 */
export const formatHourFromISOString = (isoString: string): string => {
    if(!isoString) {
        console.error("Houve um erro ao formatar horário: data inválida");
        return "";
    }
    const date = parseISO(isoString);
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

/**
 * Formata uma string ISO para Dia/Mês
 */
export const formatMonthDayFromISOString = (isoString: string) => {
    const date = parseISO(isoString);
    const dayMonth = format(date, "dd/MM");

    return dayMonth;
};

/**
 * Formata uma string ISO para o dia da semana
 */
export const formatWeekDayFromISOString = (isoString: string) => {
    const weekDay = format(isoString, "EEEE", { locale: ptBR });

    // Capitaliza a primeira letra do dia da semana
    const weekDayCapitalized = weekDay.charAt(0).toUpperCase() + weekDay.slice(1);

    return weekDayCapitalized;
}

/**
 * Retorna o mês abreviado (JAN, FEV, MAR, ...) em maiúsculo.
 */
export const formatMonthShort = (dateString: string): string => {
    const date = parseISO(dateString);
    return format(date, "MMM", { locale: ptBR }).toUpperCase();
};

/**
 * Retorna o dia da data
 */
export const formatDay = (dateString: string): string => {
    const date = parseISO(dateString);
    return format(date, "dd");
};

/**
 * Retorna o ano da data
 */
export const formatYear = (dateString: string): string => {
    const date = parseISO(dateString);
    return format(date, "yyyy");
};

/**
 * Retorna o formato do range entre inicio e fim da data
 */
export function formatDateRange(startISOString: string, endISOString: string) {
    const startDate = new Date(startISOString);
    const endDate = new Date(endISOString);

    const isSameDay =
        startDate.getFullYear() === endDate.getFullYear() &&
        startDate.getMonth() === endDate.getMonth() &&
        startDate.getDate() === endDate.getDate();

    if (isSameDay) {
        return `${format(startDate, 'HH:mm')} - ${format(endDate, 'HH:mm')}`;
    }

    return `${format(startDate, 'dd/MM HH:mm')} - ${format(endDate, 'dd/MM HH:mm')}`;
}