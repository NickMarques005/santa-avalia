import { useCallback } from "react";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { downloadEvaluationsCSV } from "@/features/evaluations/helpers/evaluationExport.helpers";

interface UseEvaluationsOverviewActionsParams {
  filteredEvaluations: BaseEvaluationItem[];
}

export function useEvaluationsOverviewActions({
  filteredEvaluations,
}: UseEvaluationsOverviewActionsParams) {
  const handleExportCSV = useCallback(() => {
    const timestamp = new Date().toISOString().split("T")[0];
    downloadEvaluationsCSV(filteredEvaluations, `avaliacoes-${timestamp}.csv`);
  }, [filteredEvaluations]);

  const handleGenerateReport = useCallback(() => {
    // TODO: acionar geração de relatório real (backend)
    console.log("Gerar relatório", filteredEvaluations.length, "avaliações");
  }, [filteredEvaluations]);

  const handleViewStats = useCallback(() => {
    // TODO: navegar pra página/painel de estatísticas de avaliação
    console.log("Ver estatísticas");
  }, []);

  return { handleExportCSV, handleGenerateReport, handleViewStats };
}
