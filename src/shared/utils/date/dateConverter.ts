/**
 * Converte ISO String para objeto Date
 */
export const isoStringToDate = (isoString: string): Date => new Date(isoString);

/**
 * Converte objeto Date para ISO String
 */
export const dateToIsoString = (date: Date): string => date.toISOString();

/**
 * Parse defensivo da parte de data de uma string.
 * - YYYY-MM-DD => Date local (midnight)
 * - ISO datetime com TZ => usa componentes UTC para preservar o dia calendário
 * - outras strings => tenta parse e usa componentes locais
 */
export const parseDateLocal = (s?: string | null): Date | null => {
  if (!s) return null;
  const trimmed = String(s).trim();
  if (!trimmed) return null;

  const isoDateOnly = /^\d{4}-\d{2}-\d{2}$/;
  if (isoDateOnly.test(trimmed)) {
    const [y, m, d] = trimmed.split("-").map((n) => parseInt(n, 10));
    return new Date(y, m - 1, d);
  }

  const dt = new Date(trimmed);
  if (Number.isNaN(dt.getTime())) return null;

  const hasTimeOrTZ =
    /T/.test(trimmed) || /Z$/.test(trimmed) || /[+-]\d{2}:\d{2}$/.test(trimmed);
  if (hasTimeOrTZ) {
    // usa componentes UTC para preservar o dia calendário do ISO datetime
    return new Date(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
  }

  // fallback: usa componentes locais
  return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
};

/** verifica se duas datas representam o mesmo dia calendário (ignora horas) */
export const isSameCalendarDay = (
  a?: Date | null,
  b?: Date | null,
): boolean => {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
};

export const toDateOnlyString = (d: Date): string => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export const toDateOnlyStringFromUTC = (d: Date): string => {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};
