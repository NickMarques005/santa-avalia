import {
  format,
  parseISO,
  isYesterday,
  isToday,
  differenceInMinutes,
  differenceInHours,
  isThisYear,
  isValid,
} from "date-fns";
import { ptBR } from "date-fns/locale";

// ─────────────────────────────────────────────
// HELPERS INTERNOS
// ─────────────────────────────────────────────

/**
 * Normaliza date-only strings ("YYYY-MM-DD") para evitar offset UTC.
 * parseISO e new Date() tratam date-only como UTC midnight, o que causa
 * regressão de 1 dia em timezones negativos (ex: Brasília UTC-3).
 * Ao adicionar T00:00:00 forçamos interpretação no horário local.
 */
export const parseDateSafe = (iso: string): Date =>
  new Date(iso.includes("T") ? iso : `${iso}T00:00:00`);

/**
 * Versão segura do parseISO do date-fns para date-only strings.
 * Usar no lugar de parseISO quando a string pode ser "YYYY-MM-DD".
 */
const parseSafe = (iso: string): Date => parseDateSafe(iso);

// ─────────────────────────────────────────────
// FORMATAÇÕES GERAIS
// ─────────────────────────────────────────────

/**
 * Formata uma data ISO string para o formato:
 * *Dia da semana*, *dia* de *mês* de *ano*
 */
export const formatFullDateTime = (dateString: string): string => {
  const date = parseSafe(dateString);
  return format(date, "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR });
};

/**
 * Formata uma string ISO para hora no formato HH:mm.
 * Requer datetime completo (com T).
 */
export const formatHourFromISOString = (isoString: string): string => {
  if (!isoString) {
    console.error("Houve um erro ao formatar horário: data inválida");
    return "";
  }
  const date = parseISO(isoString);
  return format(date, "HH:mm");
};

/**
 * Formata uma string ISO para a Label da data específica.
 * Hoje / Ontem / dd de MMMM
 */
export const getDateLabel = (isoString: string) => {
  const date = parseSafe(isoString);
  if (isToday(date)) return "Hoje";
  if (isYesterday(date)) return "Ontem";
  return format(date, "dd 'de' MMMM", { locale: ptBR });
};

/**
 * Formata uma string ISO para "12 de setembro de 2025" (sem dia da semana,
 * mês por extenso — diferente de formatFullDateTime e formatDateCompactLabel).
 */
export const formatDateLongLabel = (isoString: string): string => {
  const date = parseSafe(isoString);
  return format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
};

/**
 * Formata uma string ISO para Label compacta: "18 de mai. de 2025".
 * Seguro para date-only strings ("YYYY-MM-DD").
 */
export const formatDateCompactLabel = (iso?: string | null): string => {
  if (!iso) return "";
  try {
    return parseDateSafe(iso).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
};

/**
 * Formata uma string ISO para "dd/MM/yyyy".
 * Seguro para date-only strings.
 */
export const formatDateBR = (iso?: string | null): string => {
  if (!iso) return "";
  try {
    return parseDateSafe(iso).toLocaleDateString("pt-BR");
  } catch {
    return "";
  }
};

/**
 * Formata uma string ISO para Dia/Mês: "18/05".
 * Seguro para date-only strings.
 */
export const formatMonthDayFromISOString = (isoString: string) => {
  const date = parseSafe(isoString);
  return format(date, "dd/MM");
};

/**
 * Formatação de data customizada.
 * Seguro para date-only strings.
 */
export const formatDateCustom = (
  isoString: string,
  formatString = "dd/MM/yyyy",
) => {
  const date = parseSafe(isoString);
  return format(date, formatString, { locale: ptBR });
};

/**
 * Formata uma string ISO para o formato "dd/MM/yyyy".
 * Seguro para date-only strings.
 */
export const formatDate_ddMMyyyy = (isoString: string): string => {
  const date = parseSafe(isoString);
  return format(date, "dd/MM/yyyy");
};

/**
 * Formata uma string ISO para o dia da semana capitalizado.
 * Seguro para date-only strings.
 */
export const formatWeekDayFromISOString = (isoString: string) => {
  const date = parseSafe(isoString);
  const weekDay = format(date, "EEEE", { locale: ptBR });
  return weekDay.charAt(0).toUpperCase() + weekDay.slice(1);
};

/**
 * Retorna o mês abreviado em maiúsculo: "MAI".
 * Seguro para date-only strings.
 */
export const formatMonthShort = (dateString: string): string => {
  const date = parseSafe(dateString);
  return format(date, "MMM", { locale: ptBR }).toUpperCase();
};

/**
 * Retorna o dia da data: "18".
 * Seguro para date-only strings.
 */
export const formatDay = (dateString: string): string => {
  const date = parseSafe(dateString);
  return format(date, "dd");
};

/**
 * Retorna o ano da data: "2025".
 * Seguro para date-only strings.
 */
export const formatYear = (dateString: string): string => {
  const date = parseSafe(dateString);
  return format(date, "yyyy");
};

/**
 * Retorna o formato do range entre início e fim.
 * Espera datetime completo (com T) para cálculo correto de horário.
 */
export function formatDateRange(startISOString: string, endISOString: string) {
  const startDate = new Date(startISOString);
  const endDate = new Date(endISOString);

  const isSameDay =
    startDate.getFullYear() === endDate.getFullYear() &&
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getDate() === endDate.getDate();

  if (isSameDay) {
    return `${format(startDate, "HH:mm")} - ${format(endDate, "HH:mm")}`;
  }

  return `${format(startDate, "dd/MM HH:mm")} - ${format(endDate, "dd/MM HH:mm")}`;
}

// ─────────────────────────────────────────────
// FORMATAÇÕES RELATIVAS
// ─────────────────────────────────────────────

/**
 * Formata uma data ISO string para um formato relativo de tempo.
 *
 * - "Agora mesmo" - Se for no mesmo minuto.
 * - "1 min atrás", "10 min atrás" - Até 59 minutos.
 * - "1 hora atrás", "2 horas atrás"... até "9 horas atrás".
 * - "Hoje HH:mm" - Se for hoje, mas acima de 9 horas de diferença.
 * - "Ontem HH:mm" - Se for ontem.
 * - "dd/MM HH:mm" - Se for este ano, mas dias anteriores.
 * - "Ano passado dd/MM/yyyy HH:mm" - Se for do ano anterior.
 * - "dd/MM/yyyy HH:mm" - Se for de anos anteriores (mais de 1 ano atrás).
 */
export const formatRelativeTimeFromNow = (isoString: string): string => {
  const date = parseISO(isoString);
  const now = new Date();

  const diffMinutes = differenceInMinutes(now, date);
  const diffHours = differenceInHours(now, date);

  const isSameYear = isThisYear(date);

  if (diffMinutes < 1) return "Agora mesmo";
  if (diffMinutes === 1) return "1 min atrás";
  if (diffMinutes < 60) return `${diffMinutes} min atrás`;

  if (diffHours === 1) return "1 hora atrás";
  if (diffHours < 10) return `${diffHours} horas atrás`;

  if (isToday(date)) return `Hoje ${format(date, "HH:mm", { locale: ptBR })}`;
  if (isYesterday(date))
    return `Ontem ${format(date, "HH:mm", { locale: ptBR })}`;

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

  if (isToday(date)) return format(date, "HH:mm", { locale: ptBR });
  if (isYesterday(date))
    return `Ontem ${format(date, "HH:mm", { locale: ptBR })}`;
  if (isThisYear(date)) return format(date, "dd/MM HH:mm", { locale: ptBR });

  return format(date, "dd/MM/yyyy HH:mm", { locale: ptBR });
};

// ─────────────────────────────────────────────
// PERIOD / EVENT
// ─────────────────────────────────────────────

/**
 * Calcula a duração em dias entre duas date-only strings ("YYYY-MM-DD").
 * Retorna string legível: "1 dia", "5 dias" ou null sem início.
 * Sem `end` o evento é de um dia só (o período guarda endDate nulo nesse caso).
 */
export const calcPeriodDuration = (
  start?: string | null,
  end?: string | null,
): string | null => {
  if (!start) return null;
  const s = parseDateSafe(start);
  const e = parseDateSafe(end ?? start);
  const days = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  if (days <= 0) return "1 dia";
  const total = days + 1;
  return `${total} ${total === 1 ? "dia" : "dias"}`;
};

/**
 * Gera uma label amigável para um período específico.
 * Aceita date-only ("YYYY-MM-DD") ou datetime completo ("YYYY-MM-DDTHH:mm").
 * Retorna { main, sub? } onde sub é o horário quando presente.
 *
 * Exemplos:
 * - "18 de maio" (mesmo ano, sem horário)
 * - "18 de maio" + sub "09:00" (com horário)
 * - "18 de maio à 20 de maio" (range, mesmo ano)
 * - "18 de maio de 2024 à 20 de janeiro de 2025" (anos diferentes)
 */
export function formatPeriodLabel(
  startIso?: string | null,
  endIso?: string | null,
): { main: string; sub?: string } {
  if (!startIso) return { main: "Data indisponível" };

  const start = parseDateSafe(startIso);
  if (!isValid(start)) return { main: "Data indisponível" };

  const end = endIso ? parseDateSafe(endIso) : null;
  const endValid = end ? isValid(end) : false;

  const fmtDayMonth = (d: Date) => format(d, "dd 'de' MMMM", { locale: ptBR });
  const fmtYear = (d: Date) => format(d, "yyyy");
  const fmtTime = (d: Date) => format(d, "HH:mm");

  const startHasTime =
    typeof startIso === "string" &&
    startIso.includes("T") &&
    /\d{2}:\d{2}/.test(startIso);
  const endHasTime =
    typeof endIso === "string" &&
    !!endIso?.includes("T") &&
    /\d{2}:\d{2}/.test(endIso ?? "");

  // Apenas start
  if (!endValid || !end) {
    const dayMonth = fmtDayMonth(start);
    const yearSuffix = isThisYear(start) ? "" : ` de ${fmtYear(start)}`;
    const main = `${dayMonth}${yearSuffix}`;
    const sub = startHasTime ? fmtTime(start) : undefined;
    return sub ? { main, sub } : { main };
  }

  const sameDay =
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth() &&
    start.getDate() === end.getDate();

  if (sameDay) {
    const dayMonth = fmtDayMonth(start);
    const yearSuffix = isThisYear(start) ? "" : ` de ${fmtYear(start)}`;
    const main = `${dayMonth}${yearSuffix}`;

    if (startHasTime || endHasTime) {
      const startT = startHasTime ? fmtTime(start) : undefined;
      const endT = endHasTime ? fmtTime(end) : undefined;
      const sub =
        startT && endT
          ? `${startT} - ${endT}`
          : startT
            ? startT
            : endT
              ? endT
              : undefined;
      return sub ? { main, sub } : { main };
    }

    return { main };
  }

  // Dias diferentes
  const startDM = fmtDayMonth(start);
  const endDM = fmtDayMonth(end);
  const sameYear = start.getFullYear() === end.getFullYear();

  if (sameYear) {
    if (isThisYear(start)) return { main: `${startDM} à ${endDM}` };
    return { main: `${startDM} à ${endDM} de ${fmtYear(start)}` };
  }

  return {
    main: `${startDM} de ${fmtYear(start)} à ${endDM} de ${fmtYear(end)}`,
  };
}

/**
 * Retorna as partes (data + horário já formatados) de um intervalo datetime
 * completo (ex: effectiveStartAt/effectiveEndAt), pensado pra UI que separa
 * visualmente início e fim (ex: com um ícone de seta entre as duas datas).
 * Diferente de formatPeriodLabel (frase única "18 de maio à 20 de maio",
 * pensada pra period.startDate/endDate date-only), aqui o horário é mantido
 * mesmo em ranges de múltiplos dias, e dia único vira uma única data (sem
 * duplicar a mesma data nas duas pontas).
 *
 * - Mesmo dia   -> { sameDay: true,  start: "28 de set. de 2026 · 09:00 - 15:00" }
 * - Dias diferentes -> { sameDay: false, start: "28 de set. de 2026, 09:00", end: "30 de set. de 2026, 18:00" }
 * Requer datetime completo (com T) para cálculo correto de horário.
 */
export function formatEffectiveDateRangeParts(
  startIso?: string | null,
  endIso?: string | null,
): { sameDay: boolean; start: string; end?: string } | null {
  if (!startIso) return null;
  const start = parseISO(startIso);
  if (!isValid(start)) return null;

  const startDate = formatDateCompactLabel(startIso);
  const startTime = format(start, "HH:mm");

  const end = endIso ? parseISO(endIso) : null;
  if (!end || !isValid(end)) {
    return { sameDay: true, start: `${startDate} · ${startTime}` };
  }

  const sameDay =
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth() &&
    start.getDate() === end.getDate();
  const endTime = format(end, "HH:mm");

  if (sameDay) {
    return { sameDay: true, start: `${startDate} · ${startTime} - ${endTime}` };
  }

  const endDate = formatDateCompactLabel(endIso);
  return {
    sameDay: false,
    start: `${startDate}, ${startTime}`,
    end: `${endDate}, ${endTime}`,
  };
}

// ─────────────────────────────────────────────
// DUE DATE / TASK
// ─────────────────────────────────────────────

/**
 * Formata uma due date para exibição em task cards.
 * - "Atrasada"  - data no passado
 * - "Hoje"      - vence hoje
 * - "Amanhã"    - vence amanhã
 * - "dd MMM"    - demais casos (ex: "14 abr")
 * Seguro para date-only strings.
 */
export const formatDueDateLabel = (iso?: string | null): string | null => {
  if (!iso) return null;
  const date = parseDateSafe(iso);
  if (!isValid(date)) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((date.getTime() - today.getTime()) / 86_400_000);

  if (diffDays < 0) return "Atrasada";
  if (diffDays === 0) return "Hoje";
  if (diffDays === 1) return "Amanhã";

  return format(date, "dd MMM", { locale: ptBR });
};

// ─────────────────────────────────────────────
// SAUDAÇÃO / TODAY
// ─────────────────────────────────────────────

/**
 * Retorna uma saudação baseada no horário atual do sistema.
 * - 00h–11h59 - "Bom dia"
 * - 12h–17h59 - "Boa tarde"
 * - 18h–23h59 - "Boa noite"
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

// Formata a data de atualização de um registro para exibição amigável, com opção compacta.
export const formatUpdatedAtLabel = ({
  isoString,
  compact = false,
}: {
  isoString?: string | null;
  compact?: boolean;
}): string => {
  if (!isoString) return "";

  const date = parseISO(isoString);
  if (!isValid(date)) return "";

  const now = new Date();

  const diffMinutes = differenceInMinutes(now, date);
  const diffHours = differenceInHours(now, date);

  if (compact) {
    if (diffMinutes < 1) return "agora";
    if (diffMinutes < 60) return `há ${diffMinutes}m`;
    if (diffHours < 10) return `há ${diffHours}h`;

    if (isToday(date)) {
      return format(date, "HH:mm", { locale: ptBR });
    }

    if (isYesterday(date)) {
      return "ontem";
    }

    if (isThisYear(date)) {
      return format(date, "dd/MM", { locale: ptBR });
    }

    return format(date, "dd/MM/yy", { locale: ptBR });
  }

  if (diffMinutes < 1) return "Atualizado agora";
  if (diffMinutes === 1) return "Atualizado há 1 min";
  if (diffMinutes < 60) return `Atualizado há ${diffMinutes} min`;

  if (diffHours === 1) return "Atualizado há 1 hora";
  if (diffHours < 10) return `Atualizado há ${diffHours} horas`;

  if (isToday(date)) {
    return `Atualizado hoje às ${format(date, "HH:mm", { locale: ptBR })}`;
  }

  if (isYesterday(date)) {
    return `Atualizado ontem às ${format(date, "HH:mm", { locale: ptBR })}`;
  }

  if (isThisYear(date)) {
    return `Atualizado em ${format(date, "dd/MM 'às' HH:mm", { locale: ptBR })}`;
  }

  return `Atualizado em ${format(date, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}`;
};

// Formata uma data para exibição no formato brasileiro "dd/MM/yyyy" a partir de um objeto Date.
export function formatDateBRFromDate(d: Date): string {
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/**
 * Formata uma data ISO string para um formato relativo compacto:
 * - "Agora mesmo" - no mesmo minuto
 * - "1min atrás", "10min atrás" - até 59 minutos
 * - "1h atrás", "2h atrás"... até "23h atrás"
 * - "1d atrás", "2d atrás"... até 6 dias
 * - "dd MMM" - acima de 7 dias, mesmo ano (ex: "18 mai.")
 * - "dd MMM yyyy" - anos anteriores
 * Seguro para date-only strings ("YYYY-MM-DD").
 */
export const formatCompactRelativeTime = (iso: string): string => {
  const date = parseDateSafe(iso);
  if (!isValid(date)) return "";

  const now = new Date();
  const diffMinutes = differenceInMinutes(now, date);
  const diffHours = differenceInHours(now, date);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 1) return "Agora mesmo";
  if (diffMinutes < 60) return `${diffMinutes}min atrás`;
  if (diffHours < 24) return `${diffHours}h atrás`;
  if (diffDays < 7) return `${diffDays}d atrás`;

  if (isThisYear(date)) {
    return format(date, "dd MMM", { locale: ptBR });
  }

  return format(date, "dd MMM yyyy", { locale: ptBR });
};

/**
 * Formata um horário agendado (Evaluation.scheduledAt) com sensibilidade a
 * horário — diferente de formatCompactRelativeTime (só passado) e
 * formatDateCompactLabel (sem hora). Usado tanto para agendamento futuro
 * ("Apresentação em X") quanto para a última apresentação já ocorrida
 * ("Apresentado em X").
 *
 * Futuro:
 * - "Em 5min", "Em 40min" - até 59 minutos
 * - "Em 1h", "Em 3h" - até 23h
 * - "Amanhã às 09:00"
 * - "26/09 às 09:00" - mesmo ano, além de amanhã
 * - "26/09/2027 às 09:00" - anos seguintes
 *
 * Passado:
 * - "Hoje às 09:00"
 * - "Ontem às 09:00"
 * - "26/09 às 09:00" - mesmo ano
 * - "26/09/2025 às 09:00" - anos anteriores
 *
 * Seguro para datetime completo (precisa de horário — não usar com
 * date-only strings).
 */
export const formatScheduledDateTime = (iso: string): string => {
  const date = parseISO(iso);
  if (!isValid(date)) return "";

  const now = new Date();
  const isFuture = date.getTime() > now.getTime();
  const time = format(date, "HH:mm", { locale: ptBR });

  if (isFuture) {
    const diffMinutes = differenceInMinutes(date, now);
    const diffHours = differenceInHours(date, now);

    if (diffMinutes < 60) return `Em ${diffMinutes}min`;
    if (diffHours < 24) return `Em ${diffHours}h`;

    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const isTomorrow = tomorrow.toDateString() === date.toDateString();
    if (isTomorrow) return `Amanhã às ${time}`;

    if (isThisYear(date))
      return `${format(date, "dd/MM", { locale: ptBR })} às ${time}`;
    return `${format(date, "dd/MM/yyyy", { locale: ptBR })} às ${time}`;
  }

  if (isToday(date)) return `Hoje às ${time}`;
  if (isYesterday(date)) return `Ontem às ${time}`;
  if (isThisYear(date))
    return `${format(date, "dd/MM", { locale: ptBR })} às ${time}`;
  return `${format(date, "dd/MM/yyyy", { locale: ptBR })} às ${time}`;
};
