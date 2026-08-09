import { EvaluatorRankingItem } from "../../features/evaluations/types/evaluation.item.types";

/**
 * Simulates GET /dashboard/evaluators/ranking
 * Ordered by completedEvaluations desc.
 */
export const evaluatorRankingMock: EvaluatorRankingItem[] = [
    {
        id: "eval-1",
        name: "Ana Beatriz Santos",
        avatar: "https://i.pravatar.cc/40?img=47",
        completedEvaluations: 54,
        totalAssigned: 60,
        avgScore: 7.8,
    },
    {
        id: "eval-2",
        name: "Carlos Eduardo Lima",
        avatar: "https://i.pravatar.cc/40?img=12",
        completedEvaluations: 48,
        totalAssigned: 52,
        avgScore: 6.4,
    },
    {
        id: "eval-3",
        name: "Fernanda Oliveira",
        avatar: "https://i.pravatar.cc/40?img=32",
        completedEvaluations: 45,
        totalAssigned: 48,
        avgScore: 8.1,
    },
    {
        id: "eval-4",
        name: "Ricardo Mendes",
        avatar: "https://i.pravatar.cc/40?img=15",
        completedEvaluations: 40,
        totalAssigned: 60,
        avgScore: 5.9,
    },
    {
        id: "eval-5",
        name: "Juliana Costa",
        avatar: "https://i.pravatar.cc/40?img=44",
        completedEvaluations: 38,
        totalAssigned: 40,
        avgScore: 7.2,
    },
    {
        id: "eval-6",
        name: "Marcos Vinícius Souza",
        avatar: "https://i.pravatar.cc/40?img=68",
        completedEvaluations: 32,
        totalAssigned: 45,
        avgScore: 6.8,
    },
    {
        id: "eval-7",
        name: "Patrícia Alves",
        avatar: undefined,
        completedEvaluations: 28,
        totalAssigned: 36,
        avgScore: 7.5,
    },
    {
        id: "eval-8",
        name: "Bruno Ferreira",
        avatar: "https://i.pravatar.cc/40?img=53",
        completedEvaluations: 21,
        totalAssigned: 30,
        avgScore: 6.1,
    },
];