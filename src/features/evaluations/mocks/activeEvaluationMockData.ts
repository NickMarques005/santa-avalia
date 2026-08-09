import type { ActiveEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";

export const mockMyActiveEvaluations: ActiveEvaluationItem[] = [
  {
    id: "eval-2", evaluatorName: "Você",
    eventId: "evt-2", projectId: "proj-1",
    projectName: "App de Mobilidade Urbana", eventName: "Workshop de Inovação",
    startedAt: new Date(Date.now() - 2 * 86_400_000).toISOString(),
    progressPct: 65, criteriaFilled: 13, criteriaTotal: 20,
  },
  {
    id: "eval-5", evaluatorName: "Você",
    eventId: "evt-1", projectId: "proj-4",
    projectName: "Plataforma E-learning", eventName: "Feira de Projetos 2024",
    startedAt: new Date(Date.now() - 1 * 86_400_000).toISOString(),
    progressPct: 80, criteriaFilled: 16, criteriaTotal: 20,
  },
  {
    id: "eval-9", evaluatorName: "Você",
    eventId: "evt-3", projectId: "proj-3",
    projectName: "Fintech para Microempreendedores", eventName: "Demo Day Empreendedorismo",
    startedAt: new Date(Date.now() - 3 * 86_400_000).toISOString(),
    progressPct: 40, criteriaFilled: 8, criteriaTotal: 20,
  },
];