import type { EvaluationStatus } from "@/shared/types/evaluation/evaluation.types";
import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";
import type { PostEventProjectCoverage, PostEventProjectFlag } from "@/features/events/types/event.postEvent.types";
import { summarizeLiveWork } from "@/features/events/subfeatures/live/helpers/summarizeLiveWork";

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

// Realizadas (concluídas + grupo não compareceu) sobre o previsto — a mesma conta no banner, no KPI e no progresso.
export const postEventDoneShare = (dashboard: EventLiveDashboardStats) => {
  const { doneCount, missedCount } = summarizeLiveWork(dashboard);
  return { done: doneCount, missing: missedCount, total: dashboard.totalScheduledEvaluations, pct: percentOf(doneCount, dashboard.totalScheduledEvaluations) };
};

// "31 com nota e 1 em que o grupo não compareceu" — só quando houve ausência.
const describeDone = (dashboard: EventLiveDashboardStats) =>
  dashboard.noShowCount > 0
    ? `${dashboard.completedCount} com nota e ${dashboard.noShowCount} em que o grupo não compareceu`
    : null;

// Leitura retrospectiva da cobertura das avaliações — o evento já terminou. "Grupo não compareceu" é avaliação
// realizada (sem nota), não falta: só não avaliada / vaga sem avaliador viram ponto de atenção.
export const buildAttentionNotice = (dashboard: EventLiveDashboardStats): AttentionNotice => {
  const { done, missing, total, pct } = postEventDoneShare(dashboard);
  const breakdown = describeDone(dashboard);

  if (total === 0) {
    return { tone: "neutral", eyebrow: "Resumo", title: "Nenhuma avaliação foi agendada", description: "O evento não teve avaliações previstas." };
  }
  if (missing === 0) {
    return {
      tone: "success",
      eyebrow: "Tudo certo",
      title: "Todas as avaliações foram realizadas",
      description: breakdown
        ? `As ${total} avaliações previstas foram realizadas: ${breakdown}.`
        : `As ${total} avaliações previstas foram concluídas.`,
    };
  }
  const description = `${done} de ${total} avaliações foram realizadas${breakdown ? ` (${breakdown})` : ""}. ${missing} ${missing === 1 ? "avaliação prevista não foi realizada" : "avaliações previstas não foram realizadas"}.`;
  if (done === 0) return { tone: "danger", eyebrow: "Ponto de atenção", title: "Nenhuma avaliação foi realizada", description };
  if (pct < 40) return { tone: "danger", eyebrow: "Ponto de atenção", title: "Poucas avaliações foram realizadas", description };
  return { tone: "warning", eyebrow: "Ponto de atenção", title: "Nem todas as avaliações foram realizadas", description };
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

// Dica abaixo do progresso: o que ficou sem nota (não realizada ou grupo ausente) e o efeito na nota do projeto.
export const buildProgressHint = (dashboard: EventLiveDashboardStats): string | null => {
  const { missing } = postEventDoneShare(dashboard);
  const parts = [
    missing > 0 ? `${missing} ${missing === 1 ? "avaliação não foi realizada" : "avaliações não foram realizadas"}` : null,
    dashboard.noShowCount > 0
      ? `${dashboard.noShowCount} ${dashboard.noShowCount === 1 ? "ficou" : "ficaram"} sem nota porque o grupo não compareceu`
      : null,
  ].filter((part): part is string => part !== null);
  if (parts.length === 0) return null;
  return `${parts.join("; ")}. Os projetos afetados podem ficar sem nota ou com nota parcial.`;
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
  unrated: { label: "Sem nota", title: "Nenhuma avaliação com nota: só entra na premiação se for escolhido à mão.", tone: "neutral" },
};
