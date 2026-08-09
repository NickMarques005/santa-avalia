import { useCallback } from "react";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { downloadMyEvaluationsCSV } from "../helpers/myEvaluationExport.helpers";

interface UseMyEvaluationsActionsParams {
  filteredEvaluations: BaseEvaluationItem[];
}

export function useMyEvaluationsActions({
  filteredEvaluations,
}: UseMyEvaluationsActionsParams) {
  const handleExportCSV = useCallback(() => {
    const timestamp = new Date().toISOString().split("T")[0];
    downloadMyEvaluationsCSV(
      filteredEvaluations,
      `minhas-avaliacoes-${timestamp}.csv`,
    );
  }, [filteredEvaluations]);

  const handleGenerateReport = useCallback(() => {
    // TODO: acionar geração de relatório real (backend)
    console.log("Gerar relatório", filteredEvaluations.length, "avaliações");
  }, [filteredEvaluations]);

  const handleViewStats = useCallback(() => {
    // TODO: navegar pra painel de estatísticas pessoais de avaliação
    console.log("Ver estatísticas");
  }, []);

  return { handleExportCSV, handleGenerateReport, handleViewStats };
}
