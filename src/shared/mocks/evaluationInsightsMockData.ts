import { EventAverageScoreAggregate } from "../../features/events/types/event-average-score.types";
import { ScoreDistributionDocument } from "../types/features/scoring/score-distribution.types";

export interface EvaluationInsightEvent {
  id: string;
  name: string;
  totalEvaluations: number;
  completedEvaluations: number;
  totalEvaluators: number;
  activeEvaluators: number;
}

export interface SubmissionDataItem {
  day: string;
  submissions: number;
}

export const evaluationInsightEvents: EvaluationInsightEvent[] = [
  {
    id: "evt-1",
    name: "Feira de Ciências 2024",
    totalEvaluations: 48,
    completedEvaluations: 38,
    totalEvaluators: 12,
    activeEvaluators: 10,
  },
  {
    id: "evt-2",
    name: "Mostra Cultural",
    totalEvaluations: 32,
    completedEvaluations: 18,
    totalEvaluators: 8,
    activeEvaluators: 5,
  },
  {
    id: "evt-3",
    name: "Olimpíada de Matemática",
    totalEvaluations: 60,
    completedEvaluations: 55,
    totalEvaluators: 15,
    activeEvaluators: 15,
  },
  {
    id: "evt-4",
    name: "Semana de Arte",
    totalEvaluations: 24,
    completedEvaluations: 8,
    totalEvaluators: 6,
    activeEvaluators: 3,
  },
];

/**
 * Simulates GET /dashboard/score-distribution
 *
 * This is a single document read — the backend never aggregates on request.
 * All bucketing is maintained incrementally as evaluations are submitted.
 *
 * Added fields:
 * - globalAverage: média normalizada de todos os projetos avaliados (0–10)
 * - evaluatedProjectCount: projetos que já receberam ao menos uma nota
 * - totalProjectCount: total de projetos cadastrados (avaliados + não avaliados)
 */
export const scoreDistributionMock: ScoreDistributionDocument = {
    bucket_0_4:  21,
    bucket_5_6:  48,
    bucket_7_8:  73,
    bucket_9_10: 19,
    // Soma ponderada: (2×21 + 5.5×48 + 7.5×73 + 9.5×19) / 161 ≈ 6.34
    globalAverage: 6.34,
    // 21+48+73+19 = 161 avaliados; supondo 175 total no sistema
    evaluatedProjectCount: 161,
    totalProjectCount: 175,
    updatedAt: "2026-03-06T10:00:00.000Z",
};

/**
 * Simulates GET /dashboard/events/average-score?eventIds=...
 *
 * Each document lives in `event_score_aggregates`.
 * The backend never queries raw evaluations for this endpoint —
 * it reads pre-computed sums and counts updated with $inc.
 */
export const eventAverageScoreMock: Record<string, EventAverageScoreAggregate> = {
    "event-1": {
        eventId: "event-1",
        eventName: "Feira de Ciências 2024",
        projectNormalizedScoreSum: 354.2,
        evaluatedProjectCount: 46,
        totalProjectCount: 48,
        updatedAt: "2026-03-06T10:00:00.000Z",
    },
    "event-2": {
        eventId: "event-2",
        eventName: "Mostra Cultural",
        projectNormalizedScoreSum: 178.5,
        evaluatedProjectCount: 28,
        totalProjectCount: 32,
        updatedAt: "2026-03-06T10:00:00.000Z",
    },
    "event-3": {
        eventId: "event-3",
        eventName: "Olimpíada de Matemática",
        projectNormalizedScoreSum: 498.0,
        evaluatedProjectCount: 60,
        totalProjectCount: 60,
        updatedAt: "2026-03-06T10:00:00.000Z",
    },
    "event-4": {
        eventId: "event-4",
        eventName: "Semana de Arte",
        projectNormalizedScoreSum: 89.6,
        evaluatedProjectCount: 14,
        totalProjectCount: 24,
        updatedAt: "2026-03-06T10:00:00.000Z",
    },
    "event-5": {
        eventId: "event-5",
        eventName: "Hackathon Inovação",
        projectNormalizedScoreSum: 271.8,
        evaluatedProjectCount: 34,
        totalProjectCount: 36,
        updatedAt: "2026-03-06T10:00:00.000Z",
    },
    "event-6": {
        eventId: "event-6",
        eventName: "Mostra de Robótica",
        projectNormalizedScoreSum: 143.1,
        evaluatedProjectCount: 18,
        totalProjectCount: 20,
        updatedAt: "2026-03-06T10:00:00.000Z",
    },
    "event-7": {
        eventId: "event-7",
        eventName: "Olimpíada de Física",
        projectNormalizedScoreSum: 312.4,
        evaluatedProjectCount: 40,
        totalProjectCount: 42,
        updatedAt: "2026-03-06T10:00:00.000Z",
    },
    "event-8": {
        eventId: "event-8",
        eventName: "Feira de Inovação",
        projectNormalizedScoreSum: 224.7,
        evaluatedProjectCount: 30,
        totalProjectCount: 30,
        updatedAt: "2026-03-06T10:00:00.000Z",
    },
};