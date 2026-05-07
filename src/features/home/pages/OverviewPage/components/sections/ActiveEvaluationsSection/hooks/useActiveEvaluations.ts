import { activeEvaluationsMock } from "@/shared/mocks/activeEvaluationsMockData";
import { ActiveEvaluationItem } from "@/shared/types/features/evaluation/evaluation.item.types";
import { useState, useEffect } from "react";

interface UseActiveEvaluationsReturn {
    evaluations: ActiveEvaluationItem[];
    isLoading: boolean;
}

/**
 * Busca avaliações em andamento no momento.
 * Substituir mock por: GET /dashboard/evaluations/active
 *
 * Em produção, considerar polling curto (ex: 30s) para manter dados frescos.
 */
export function useActiveEvaluations(): UseActiveEvaluationsReturn {
    const [evaluations, setEvaluations] = useState<ActiveEvaluationItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        Promise.resolve(activeEvaluationsMock).then((data) => {
            setEvaluations(data);
            setIsLoading(false);
        });
    }, []);

    return { evaluations, isLoading };
}