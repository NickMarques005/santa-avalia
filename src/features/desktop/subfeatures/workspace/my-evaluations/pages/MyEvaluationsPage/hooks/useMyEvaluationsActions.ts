import { useCallback } from "react";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { downloadMyEvaluationsCSV } from "../helpers/myEvaluationExport.helpers";
import { useGenerateReportFromEvaluations } from "@/features/reports/hooks/useGenerateReportFromEvaluations";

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

  // Avaliador gerando o relatório das próprias avaliações (geração restrita, RDN Relatórios §5.1).
  const handleGenerateReport = useGenerateReportFromEvaluations({ evaluations: filteredEvaluations, restricted: true });

  const handleViewStats = useCallback(() => {
    // TODO: navegar pra painel de estatísticas pessoais de avaliação
    console.log("Ver estatísticas");
  }, []);

  return { handleExportCSV, handleGenerateReport, handleViewStats };
}
