
import { format, parseISO, isYesterday, isToday, 
    differenceInMinutes, differenceInHours, isThisYear } from "date-fns";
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

/**
 * Formata uma data ISO string para um formato relativo de tempo.
 * 
 * - "Agora mesmo" → Se for no mesmo minuto.
 * - "1 min atrás", "10 min atrás" → Até 59 minutos.
 * - "1 hora atrás", "2 horas atrás"... até "9 horas atrás".
 * - "Hoje HH:mm" → Se for hoje, mas acima de 9 horas de diferença.
 * - "Ontem HH:mm" → Se for ontem.
 * - "dd/MM HH:mm" → Se for este ano, mas dias anteriores.
 * - "Ano passado dd/MM/yyyy HH:mm" → Se for do ano anterior.
 * - "dd/MM/yyyy HH:mm" → Se for de anos anteriores (mais de 1 ano atrás).
 */
export const formatRelativeTimeFromNow = (isoString: string) => {
    const date = parseISO(isoString);
    const now = new Date();

    const diffMinutes = differenceInMinutes(now, date);
    const diffHours = differenceInHours(now, date);

    const isSameYear = isThisYear(date);
    const isLastYear = date.getFullYear() === now.getFullYear() - 1;

    if (diffMinutes < 1) return "Agora mesmo";
    if (diffMinutes === 1) return "1 min atrás";
    if (diffMinutes < 60) return `${diffMinutes} min atrás`;

    if (diffHours === 1) return "1 hora atrás";
    if (diffHours < 10) return `${diffHours} horas atrás`;

    if (isToday(date)) return `Hoje ${format(date, "HH:mm")}`;
    if (isYesterday(date)) return `Ontem ${format(date, "HH:mm")}`;

    if (isLastYear) {
        return `Ano passado ${format(date, "dd/MM/yyyy HH:mm")}`;
    }

    if (isSameYear) {
        return `${format(date, "dd/MM")} ${format(date, "HH:mm")}`;
    }

    return `${format(date, "dd/MM/yyyy")} ${format(date, "HH:mm")}`;
};