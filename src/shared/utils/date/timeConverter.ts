/** converte "HH:mm" para minutos desde meia-noite; retorna NaN quando inválido */
export const parseTimeToMinutes = (time?: string | null): number => {
  if (!time) return NaN;
  const parts = String(time).split(":").map((n) => parseInt(n, 10));
  const hh = parts[0];
  const mm = parts[1] ?? 0;
  if (Number.isNaN(hh) || Number.isNaN(mm)) return NaN;
  return hh * 60 + mm;
};