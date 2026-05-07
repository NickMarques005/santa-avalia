export interface EvaluatorRankingItem {
  id: string;
  name: string;
  avatar?: string;
  completedEvaluations: number;
  totalAssigned: number;
  avgScore: number; // média das notas que este avaliador deu
}

export interface ActiveEvaluationItem {
  id: string;
  evaluatorName: string;
  evaluatorAvatar?: string;
  projectName: string;
  projectImage?: string;
  eventName: string;
  startedAt: string; // ISO — quando esta sessão de avaliação foi iniciada
  progressPct: number; // 0–100, % de critérios já preenchidos
  criteriaFilled: number;
  criteriaTotal: number;
}
