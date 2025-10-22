/** número de dias entre duas datas (inclusive) usando apenas parte calendário */
export const daysBetweenInclusive = (a: Date, b: Date): number => {
  const start = new Date(a.getFullYear(), a.getMonth(), a.getDate());
  const end = new Date(b.getFullYear(), b.getMonth(), b.getDate());
  const diffMs = end.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000));
  return diffDays >= 0 ? diffDays + 1 : 0;
};

/**
 * Conta quantas vezes um determinado weekday (0..6) aparece no intervalo [from, to] (inclusive).
 * Usa daysBetweenInclusive internamente.
 */
export const countWeekdayOccurrences = (from: Date, to: Date, weekday: number): number => {
  if (to < from) return 0;
  const totalDays = daysBetweenInclusive(from, to);
  const startDow = from.getDay();
  const offset = (weekday - startDow + 7) % 7;
  if (offset >= totalDays) return 0;
  const remaining = totalDays - offset;
  return Math.floor((remaining + 6) / 7);
};