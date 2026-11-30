import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";

// O que ainda falta no evento, numa regra só (header, "Quem está avaliando", card da sessão):
// - pendente = não iniciada + atrasada + em andamento + vínculo aberto que ninguém pegou + designado sem avaliador;
// - não compareceu / não avaliado = finalizadas sem nota: contam no progresso (`resolvedCount`), não como concluídas com nota;
// - vínculo aberto que ainda aceita avaliador novo não é pendência, mas segura o "tudo resolvido" até encerrar as vagas.
// Pós-evento: "realizada" (`doneCount`) = concluída + grupo não compareceu (o avaliador fez a parte dele); o que falta
// para o total (`missedCount`: não avaliada, resíduo aberto, vaga sem avaliador) é o que de fato não aconteceu.
// FONTE ÚNICA: nunca compare `completedCount` com o total para dizer "falta avaliação" — use este resumo.
export function summarizeLiveWork(dashboard: EventLiveDashboardStats) {
  const {
    totalScheduledEvaluations,
    completedCount,
    pendingCount,
    overdueCount,
    inProgressCount,
    openAwaitingCount = 0,
    unassignedAssignmentCount = 0,
    openAcceptingCount = 0,
    openClosableCount = 0,
    noShowCount,
    notEvaluatedCount,
  } = dashboard;

  const remaining = pendingCount + overdueCount + inProgressCount + openAwaitingCount + unassignedAssignmentCount;
  const resolvedWithoutGrade = noShowCount + notEvaluatedCount;

  const isAllResolved = totalScheduledEvaluations > 0 && remaining === 0 && openAcceptingCount === 0;
  const doneCount = completedCount + noShowCount;

  return {
    remaining,
    doneCount,
    missedCount: Math.max(0, totalScheduledEvaluations - doneCount),
    resolvedCount: completedCount + resolvedWithoutGrade,
    resolvedWithoutGrade,
    openAcceptingCount,
    openClosableCount,
    hasNothingPlanned: totalScheduledEvaluations === 0,
    isAllResolved,
    isAllCompleted: isAllResolved && completedCount === totalScheduledEvaluations,
  };
}
