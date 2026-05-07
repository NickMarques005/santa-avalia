import { RecentTimeGroup } from "@/shared/types/time/time-group.types";

export const getRecentTimeGroup = (dateString: string): RecentTimeGroup => {
  const date = new Date(dateString);
  const now = new Date();

  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // Hoje
  if (diffDays === 0) return "today";

  // Ontem
  if (diffDays === 1) return "yesterday";

  // Esta semana (últimos 7 dias)
  if (diffDays <= 7) return "thisWeek";

  // Este mês (últimos 30 dias)
  if (diffDays <= 30) return "thisMonth";

  // Este semestre (últimos 180 dias)
  if (diffDays <= 180) return "thisSemester";

  // Este ano (últimos 365 dias)
  if (diffDays <= 365) return "thisYear";

  return "older";
};

export const getRecentTimeGroupLabel = (group: RecentTimeGroup): string => {
  const labels: Record<RecentTimeGroup, string> = {
    today: "Hoje",
    yesterday: "Ontem",
    thisWeek: "Esta Semana",
    thisMonth: "Este Mês",
    thisSemester: "Este Semestre",
    thisYear: "Este Ano",
    older: "Mais Antigos",
  };
  return labels[group];
};