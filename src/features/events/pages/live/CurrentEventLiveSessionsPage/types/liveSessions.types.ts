// Escopo do toggle "Minhas sessões" / "Todas" — "mine" filtra pra sessões
// onde o usuário atual é avaliador de algum vínculo (mesmo filtro por
// evaluatorId que useLiveEventEvaluationGroups já aplica pra Avaliações).
export type LiveSessionsScope = "mine" | "all";
