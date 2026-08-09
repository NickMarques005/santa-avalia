/** formata "HH:mm" para exibição amigável, removendo zero à esquerda da hora (ex: "09:00" -> "9:00") */
export const formatTimeString = (timeStr?: string | null): string => {
  if (!timeStr) return "—";
  const parts = timeStr.split(":").map((n) => parseInt(n, 10));
  if (parts.length === 0 || Number.isNaN(parts[0])) return "—";
  const hh = parts[0];
  const mm = parts[1] ?? 0;
  return `${hh}:${mm.toString().padStart(2, "0")}`.replace(/^0(?=\d:)/, "");
};

/** formata minutos totais em texto legível: "1d 2h 30m" */
export const formatTimeDuration = (minutes: number): string => {
  if (minutes <= 0) return "0m";
  const days = Math.floor(minutes / (60 * 24));
  const hours = Math.floor((minutes % (60 * 24)) / 60);
  const mins = minutes % 60;
  const parts: string[] = [];
  if (days) parts.push(`${days}d`);
  if (hours) parts.push(`${hours}h`);
  if (mins) parts.push(`${mins}m`);
  return parts.join(" ");
};
