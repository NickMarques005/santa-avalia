import { ActiveEvaluationItem } from "../../features/evaluations/types/evaluation.item.types";

/**
 * Simulates GET /dashboard/evaluations/active
 * Returns evaluations currently in progress (started but not submitted).
 * Max 3 items returned by the backend.
 */
export const activeEvaluationsMock: ActiveEvaluationItem[] = [
    {
        id: "active-eval-1",
        evaluatorName: "Ana Beatriz Santos",
        evaluatorAvatar: "https://i.pravatar.cc/40?img=47",
        projectImage: "https://picsum.photos/seed/robo/40/40",
        projectName: "Robô Seguidor de Linha",
        eventName: "Mostra de Robótica",
        startedAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),   // 8min atrás
        progressPct: 60,
        criteriaFilled: 3,
        criteriaTotal: 5,
    },
    {
        id: "active-eval-2",
        evaluatorName: "Carlos Eduardo Lima",
        evaluatorAvatar: "https://i.pravatar.cc/40?img=12",
        projectName: "Síntese de Proteínas Artificiais",
        eventName: "Feira de Ciências 2024",
        startedAt: new Date(Date.now() - 22 * 60 * 1000).toISOString(),  // 22min atrás
        progressPct: 80,
        criteriaFilled: 4,
        criteriaTotal: 5,
    },
    {
        id: "active-eval-3",
        evaluatorName: "Fernanda Oliveira",
        evaluatorAvatar: "https://i.pravatar.cc/40?img=32",
        projectName: "App de Gestão Hídrica",
        eventName: "Hackathon Inovação",
        startedAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),   // 3min atrás
        progressPct: 20,
        criteriaFilled: 1,
        criteriaTotal: 5,
        projectImage: "https://picsum.photos/seed/agua/40/40",
    },
];