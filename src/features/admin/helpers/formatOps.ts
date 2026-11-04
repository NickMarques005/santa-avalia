import { formatFileSize } from "@/shared/utils/file/fileValidation";

export const formatBytes = (bytes: number | null | undefined): string => (bytes == null ? "—" : formatFileSize(bytes));

export const formatDateTime = (iso: string): string =>
  new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });

export const formatShortDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });

export const formatUptime = (seconds: number): string => {
  const days = Math.floor(seconds / 86_400);
  const hours = Math.floor((seconds % 86_400) / 3_600);
  const minutes = Math.floor((seconds % 3_600) / 60);
  if (days > 0) return `${days} d ${hours} h`;
  if (hours > 0) return `${hours} h ${minutes} min`;
  return `${minutes} min`;
};

// "hoje, 15:48" · "ontem, 11:20" · "28/10, 16:22" (com o ano quando não é o atual)
export const formatLogWhen = (iso: string): string => {
  const date = new Date(iso);
  const time = date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const daysAgo = Math.round((startOfDay(new Date()) - startOfDay(date)) / 86_400_000);
  if (daysAgo === 0) return `hoje, ${time}`;
  if (daysAgo === 1) return `ontem, ${time}`;
  const day = date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    ...(date.getFullYear() === new Date().getFullYear() ? {} : { year: "2-digit" }),
  });
  return `${day}, ${time}`;
};

export const SERVICE_STATUS_LABEL = { ok: "Operando", slow: "Lento", down: "Fora do ar" } as const;

// "agora" · "há 12 min" · "há 2 h" · "há 3 d"
export const formatTimeAgo = (iso: string): string => {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60_000));
  if (minutes < 1) return "agora";
  if (minutes < 60) return `há ${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `há ${hours} h`;
  return `há ${Math.round(hours / 24)} d`;
};

// 58,4% · 0,02% (frações pequenas ganham mais uma casa para não virar "0%")
export const formatPercent = (ratio: number): string => {
  const percent = ratio * 100;
  return `${percent.toLocaleString("pt-BR", { maximumFractionDigits: percent < 1 ? 2 : 1 })}%`;
};
