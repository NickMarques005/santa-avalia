import { scoreDistributionMock } from "@/shared/mocks/evaluationInsightsMockData";
import { ScoreDistributionChartPoint } from "@/shared/types/features/scoring/score-distribution.types";
import { useState, useEffect } from "react";
import { mapScoreDistributionToChartPoints } from "../../../helpers/mapScoreDistributionToChartPoints";

interface UseScoreDistributionReturn {
    points: ScoreDistributionChartPoint[];
    totalProjects: number;
    isLoading: boolean;
}

/**
 * Fetches the global score distribution aggregate.
 *
 * This is a single-document read on the backend — always fast regardless
 * of how many evaluations or projects exist in the system.
 *
 * To connect to a real API, replace the mock fetch with:
 *   const doc = await api.get('/dashboard/score-distribution');
 */
export function useScoreDistribution(): UseScoreDistributionReturn {
    const [points, setPoints] = useState<ScoreDistributionChartPoint[]>([]);
    const [totalProjects, setTotalProjects] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulates async API call — replace with real fetch
        Promise.resolve(scoreDistributionMock).then((doc) => {
            const chartPoints = mapScoreDistributionToChartPoints(doc);
            const total = chartPoints.reduce((sum, p) => sum + p.projectCount, 0);
            setPoints(chartPoints);
            setTotalProjects(total);
            setIsLoading(false);
        });
    }, []);

    return { points, totalProjects, isLoading };
}