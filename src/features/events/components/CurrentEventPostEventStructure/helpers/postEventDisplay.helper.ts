import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";
import type { PostEventProjectCoverage, PostEventProjectFlag } from "@/features/events/types/event.postEvent.types";

export type PostEventTone = "success" | "warning" | "danger" | "neutral" | "info";

export const formatScore = (value: number) => value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

// Fallback "vidro vermelho" dos avatares de pessoa (sem foto): tinta clara + ícone vermelho, não preenchido.
export const GLASS_AVATAR_PROPS = {
  backgroundColor: "linear-gradient(145deg, rgba(255, 241, 243, 0.95) 0%, rgba(254, 205, 211, 0.75) 100%)",
  iconColor: "#e11d48",
  boxShadow: "inset 0 0 0 1px rgba(225, 29, 72, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
} as const;

export const percentOf = (part: number, total: number) => (total > 0 ? Math.round((part / total) * 100) : 0);

export interface AttentionNotice {
  tone: PostEventTone;
  eyebrow: string;
  title: string;
  description: string;
}

// Leitura retrospectiva da cobertura das avaliações — o evento já terminou.
export const buildAttentionNotice = (dashboard: EventLiveDashboardStats): AttentionNotice => {
  const { totalScheduledEvaluations: total, completedCount: done } = dashboard;
  const missing = total - done;
  const pct = percentOf(done, total);

  if (total === 0) {
    return { tone: "neutral", eyebrow: "Resumo", title: "Nenhuma avaliação foi agendada", description: "O evento não teve avaliações previstas." };
  }
  if (done === total) {
    return {
      tone: "success",
      eyebrow: "Tudo certo",
      title: "Todas as avaliações foram concluídas",
      description: `As ${total} avaliações previstas foram realizadas.`,
    };
  }
  const description = `${done} de ${total} avaliações foram concluídas. ${missing} ${missing === 1 ? "avaliação prevista ainda não foi realizada" : "avaliações previstas ainda não foram realizadas"}.`;
  if (done === 0) return { tone: "danger", eyebrow: "Ponto de atenção", title: "Nenhuma avaliação foi concluída", description };
  if (pct < 40) return { tone: "danger", eyebrow: "Ponto de atenção", title: "Poucas avaliações foram concluídas", description };
  return { tone: "warning", eyebrow: "Ponto de atenção", title: "Nem todas as avaliações foram concluídas", description };
};

export interface ProgressLegendItem {
  key: string;
  label: string;
  value: number;
  tone: PostEventTone | "primary";
}

// Pós-evento só tem estados finais: o encerramento converte o que ficou aberto (pendente, atrasada, em
// andamento) em "não avaliada". Somar os abertos aqui cobre algum resíduo sem mostrar estados de evento ativo.
const notEvaluatedOf = (dashboard: EventLiveDashboardStats) =>
  dashboard.notEvaluatedCount + dashboard.pendingCount + dashboard.overdueCount + dashboard.inProgressCount;

export const buildProgressLegend = (dashboard: EventLiveDashboardStats): ProgressLegendItem[] => [
  { key: "completed", label: "Concluídas", value: dashboard.completedCount, tone: "primary" },
  { key: "notEvaluated", label: "Não avaliadas", value: notEvaluatedOf(dashboard), tone: "neutral" },
  { key: "noShow", label: "Grupo não compareceu", value: dashboard.noShowCount, tone: "danger" },
];

// Dica abaixo do progresso: o que ficou sem avaliação e o efeito na nota.
export const buildProgressHint = (dashboard: EventLiveDashboardStats): string | null => {
  const notDone = notEvaluatedOf(dashboard) + dashboard.noShowCount;
  if (notDone > 0) {
    return `${notDone} ${notDone === 1 ? "avaliação não foi realizada" : "avaliações não foram realizadas"}. Os projetos afetados podem ficar sem nota ou com nota parcial.`;
  }
  return null;
};

// Evento encerrado: qualquer estado aberto (resíduo) aparece como "Não avaliada".
const NOT_EVALUATED = { label: "Não avaliada", tone: "neutral" } as const;
export const PARTICIPATION_STATUS: Record<EvaluationStatus, { label: string; tone: PostEventTone }> = {
  completed: { label: "Concluída", tone: "success" },
  in_progress: NOT_EVALUATED,
  scheduled: NOT_EVALUATED,
  available: NOT_EVALUATED,
  overdue: NOT_EVALUATED,
  not_evaluated: NOT_EVALUATED,
  no_show: { label: "Grupo não compareceu", tone: "danger" },
};

export const COVERAGE_DISPLAY: Record<PostEventProjectCoverage, { label: string; tone: PostEventTone }> = {
  complete: { label: "Completo", tone: "success" },
  partial: { label: "Parcial", tone: "warning" },
  none: { label: "Sem avaliação", tone: "neutral" },
};

export const FLAG_DISPLAY: Record<PostEventProjectFlag, { label: string; title: string; tone: PostEventTone }> = {
  revised: { label: "Revisada", title: "A nota mudou depois do encerramento.", tone: "info" },
  outlier: { label: "Divergência", title: "Há avaliação fora da curva que não foi descartada.", tone: "warning" },
  unrated: { label: "Sem nota", title: "O projeto não entra no ranking.", tone: "neutral" },
};
