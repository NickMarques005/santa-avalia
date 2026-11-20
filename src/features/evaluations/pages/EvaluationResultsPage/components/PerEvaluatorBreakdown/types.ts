import { ConsolidatedEntry } from "@/features/evaluations/types/evaluation.consolidation.types";

export interface PerEvaluatorBreakdownProps {
  // Cada avaliação concluída do vínculo, já com nome, nota, desvio, peso, outlier e descarte (vem do servidor).
  entries: ConsolidatedEntry[];
  maxScore: number;
  // false = formulário sem nota: a lista mostra só quem avaliou e o feedback.
  hasGrade?: boolean;
  // Descartar/restaurar só vale com o evento em andamento ou encerrado — fora disso o botão some.
  canToggleDiscard?: boolean;
  // Ausentes = sem a ação (apresentação: não há descarte nem página pública).
  onToggleDiscard?: (entry: ConsolidatedEntry, discarded: boolean) => void;
  // Esconde/mostra o comentário na página pública do projeto.
  onTogglePublicFeedback?: (entry: ConsolidatedEntry, hidden: boolean) => void;
  onViewDetails: (evaluationId: string) => void;
  pendingEvaluationId?: string | null;
}
