import { evaluatorRankingMock } from "@/shared/mocks/evaluatorRankingMockData";
import { EvaluatorRankingItem } from "@/features/evaluations/types/evaluation.item.types";
import { useState, useEffect } from "react";


interface UseEvaluatorRankingReturn {
    evaluators: EvaluatorRankingItem[];
    isLoading: boolean;
}

/**
 * Busca o ranking de avaliadores mais ativos.
 * Substituir mock por: GET /dashboard/evaluators/ranking
 */
export function useEvaluatorRanking(): UseEvaluatorRankingReturn {
    const [evaluators, setEvaluators] = useState<EvaluatorRankingItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        Promise.resolve(evaluatorRankingMock).then((data) => {
            setEvaluators(data);
            setIsLoading(false);
        });
    }, []);

    return { evaluators, isLoading };
}