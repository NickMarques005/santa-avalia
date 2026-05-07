
import { format, parseISO, isYesterday, isToday, 
    differenceInMinutes, differenceInHours, isThisYear, 
    isValid} from "date-fns";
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
 * Formata uma string ISO para a Label compacta
 */
export const formatDateCompactLabel = (iso?: string | null): string => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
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
 * Formatação de data customizada
 */
export const formatDateCustom = (isoString: string, formatString = "dd/MM/yyyy") => {
  const date = parseISO(isoString);
  return format(date, formatString, { locale: ptBR });
};

/**
 * Formata uma string ISO para o formato Dia/Mês/Ano
 */
export const formatDate_ddMMyyyy = (isoString: string): string => {
  const date = parseISO(isoString);
  return format(date, "dd/MM/yyyy");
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
export const formatRelativeTimeFromNow = (isoString: string): string => {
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

  if (isToday(date)) return `Hoje ${format(date, "HH:mm", { locale: ptBR })}`;
  if (isYesterday(date)) return `Ontem ${format(date, "HH:mm", { locale: ptBR })}`;

  if (isLastYear) {
    return `Ano passado ${format(date, "dd/MM/yyyy HH:mm", { locale: ptBR })}`;
  }

  if (isSameYear) {
    return `${format(date, "dd/MM HH:mm", { locale: ptBR })}`;
  }

  return `${format(date, "dd/MM/yyyy HH:mm", { locale: ptBR })}`;
};

/**
 * Formata timestamp para uso em mensagens:
 * - Hoje -> "HH:mm"
 * - Ontem -> "Ontem HH:mm"
 * - Mesmo ano -> "dd/MM HH:mm"
 * - Ano diferente -> "dd/MM/yyyy HH:mm"
 *
 * Aceita ISO string ou Date.
 */
export const formatMessageTime = (isoOrDate?: string | Date): string => {
  if (!isoOrDate) return "";

  const date = typeof isoOrDate === "string" ? parseISO(isoOrDate) : isoOrDate;
  if (!isValid(date)) return "";

  if (isToday(date)) {
    return format(date, "HH:mm", { locale: ptBR });
  }

  if (isYesterday(date)) {
    return `Ontem ${format(date, "HH:mm", { locale: ptBR })}`;
  }

  if (isThisYear(date)) {
    return format(date, "dd/MM HH:mm", { locale: ptBR });
  }

  return format(date, "dd/MM/yyyy HH:mm", { locale: ptBR });
};

/**
 * Gera uma label amigável para um período específico
 *
 */
export function formatPeriodLabel(startIso?: string | null, endIso?: string | null) {
  if (!startIso) return { main: "Data indisponível" };

  const start = parseISO(startIso);
  const startValid = isValid(start);
  const end = endIso ? parseISO(endIso) : null;
  const endValid = end ? isValid(end) : false;

  if (!startValid) return { main: "Data indisponível" };

  const fmtDayMonth = (d: Date) => format(d, "dd 'de' MMMM", { locale: ptBR });
  const fmtYear = (d: Date) => format(d, "yyyy");
  const fmtTime = (d: Date) => format(d, "HH:mm");

  const startHasTime = typeof startIso === "string" && startIso.includes("T") && /\d{2}:\d{2}/.test(startIso);
  const endHasTime = typeof endIso === "string" && endIso?.includes("T") && /\d{2}:\d{2}/.test(endIso ?? "");

  // Apenas start
  if (!endValid) {
    const dayMonth = fmtDayMonth(start);
    const yearSuffix = isThisYear(start) ? "" : ` de ${fmtYear(start)}`;
    const main = `${dayMonth}${yearSuffix}`;
    const sub = startHasTime ? fmtTime(start) : undefined;
    return sub ? { main, sub } : { main };
  }

  // Ambos válidos
  if (!end) return { main: "Data indisponível" };

  const sameDay =
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth() &&
    start.getDate() === end.getDate();

  // same day -> show date as main, and times (if present) as sub
  if (sameDay) {
    const dayMonth = fmtDayMonth(start);
    const yearSuffix = isThisYear(start) ? "" : ` de ${fmtYear(start)}`;
    const main = `${dayMonth}${yearSuffix}`;

    if (startHasTime || endHasTime) {
      // if both have time show range; if only one has time, show whichever exists
      const startT = startHasTime ? fmtTime(start) : undefined;
      const endT = endHasTime ? fmtTime(end) : undefined;
      const sub =
        startT && endT ? `${startT} - ${endT}` : startT ? startT : endT ? endT : undefined;
      return sub ? { main, sub } : { main };
    }

    return { main };
  }

  // different days
  const startDM = fmtDayMonth(start);
  const endDM = fmtDayMonth(end);

  const sameYear = start.getFullYear() === end.getFullYear();

  if (sameYear) {
    // same year: if this year omit year, else append single year after end
    if (isThisYear(start)) {
      return { main: `${startDM} à ${endDM}` };
    } else {
      const y = fmtYear(start); // same as end year
      return { main: `${startDM} à ${endDM} de ${y}` };
    }
  }

  // different years -> show year for both
  const startFull = `${startDM} de ${fmtYear(start)}`;
  const endFull = `${endDM} de ${fmtYear(end)}`;
  return { main: `${startFull} à ${endFull}` };
}

/**
 * Retorna uma saudação baseada no horário atual do sistema.
 * - 00h–11h59 → "Bom dia"
 * - 12h–17h59 → "Boa tarde"
 * - 18h–23h59 → "Boa noite"
 */
export const getTimeGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return "Bom dia";
    if (hour < 18) return "Boa tarde";
    return "Boa noite";
};

/**
 * Formata a data atual para exibição longa localizada em pt-BR.
 */
export const formatTodayLong = (): string => {
    return new Date().toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};

/**
 * Formata uma due date para exibição em task cards.
 * - "Atrasada"  → data no passado
 * - "Hoje"      → vence hoje
 * - "Amanhã"    → vence amanhã
 * - "dd MMM"    → demais casos (ex: "14 abr")
 */
export const formatDueDateLabel = (iso?: string | null): string | null => {
    if (!iso) return null;
    const date = parseISO(iso);
    if (!isValid(date)) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((date.getTime() - today.getTime()) / 86_400_000);

    if (diffDays < 0)  return "Atrasada";
    if (diffDays === 0) return "Hoje";
    if (diffDays === 1) return "Amanhã";

    return format(date, "dd MMM", { locale: ptBR });
};