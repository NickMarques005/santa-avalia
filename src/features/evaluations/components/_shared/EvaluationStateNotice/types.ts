import type { EvaluationStateView } from "@/features/evaluations/helpers/evaluationStateView";

export interface EvaluationStateNoticeProps {
  view: EvaluationStateView;
  // Destino de "evaluate"/"continue".
  evaluationId?: string;
  onRetry?: () => void;
  // `page` centraliza na área toda (erro de carregamento); `inline` convive com outros blocos da página.
  layout?: "page" | "inline";
}
