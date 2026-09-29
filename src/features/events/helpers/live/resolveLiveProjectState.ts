import type { LiveSessionProjectState } from "@/features/events/types/event.live.overview.types";

interface ResolveLiveProjectStateInput {
  totalEvaluations: number;
  completedEvaluations: number;
  // alguma avaliação em andamento/pausada, mesmo sem nenhuma concluída ainda
  hasOngoing: boolean;
}

// Regra única de estado agregado de um projeto — usada tanto no recorte por
// sessão (aba Geral) quanto no total do evento (aba Projetos), pra que o
// mesmo projeto nunca apareça "Concluído" num lugar e "Em andamento" noutro
// só por divergência de regra.
export function resolveLiveProjectState({
  totalEvaluations,
  completedEvaluations,
  hasOngoing,
}: ResolveLiveProjectStateInput): LiveSessionProjectState {
  if (totalEvaluations === 0) return "unassigned";
  if (completedEvaluations === totalEvaluations) return "completed";
  if (completedEvaluations > 0 || hasOngoing) return "in_progress";
  return "pending";
}
