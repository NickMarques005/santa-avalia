import React from "react";
import { SkeletonBox } from "@/shared/components/feedback/skeleton";
import { EvaluationStateNotice } from "@/features/evaluations/components/_shared/EvaluationStateNotice";
import {
  RESULTS_LOAD_ERROR_VIEW,
  resolveEvaluatorResultsState,
  resolveNoCompletedEvaluationsState,
} from "@/features/evaluations/helpers/evaluationStateView";
import {
  toPresentationConsolidated,
  toPresentationProjectResult,
} from "@/features/evaluations/helpers/presentationEvaluationResults";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import { useGetPresentationResults } from "@/features/presentations/services/presentation.api";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import ConsolidatedScoreSummary from "../ConsolidatedScoreSummary";
import PerEvaluatorBreakdown from "../PerEvaluatorBreakdown";
import FormResultsFallback from "../FormResultsFallback";
import EvaluatorProjectResultCard from "../EvaluatorProjectResultCard";

const PARTIAL_NOTE =
  "Resultado parcial: ainda pode mudar até a apresentação ser encerrada.";

/**
 * Resultados de uma avaliação de APRESENTAÇÃO, a partir do resultado da própria apresentação. Gestão: nota do
 * projeto + este formulário por avaliador (parcial enquanto em andamento). Avaliador: a própria avaliação e, depois
 * de encerrada, a nota/posição do projeto. Não existe descarte nem página pública aqui.
 */
const PresentationEvaluationResults: React.FC<{
  bundle: EvaluationDetailBundle;
}> = ({ bundle }) => {
  const { navigateToViewEvaluation } = useEvaluationNavigation();
  const { viewer, presentation, project, form } = bundle;
  const canLoad = viewer.canManage || viewer.canViewProjectResult;
  const query = useGetPresentationResults(presentation?.id, {
    enabled: canLoad,
    live: viewer.canManage && presentation?.status === "in_progress",
  });
  const results = query.data?.data;

  if (!canLoad) {
    const state = resolveEvaluatorResultsState(bundle);
    return (
      <>
        {state && (
          <EvaluationStateNotice
            view={state}
            evaluationId={bundle.evaluation.id}
          />
        )}
        <FormResultsFallback bundle={bundle} />
      </>
    );
  }
  if (query.isLoading) return <SkeletonBox height={180} radius={16} />;
  if (!results)
    return (
      <EvaluationStateNotice
        view={RESULTS_LOAD_ERROR_VIEW}
        onRetry={() => void query.refetch()}
      />
    );

  const projectResult = toPresentationProjectResult(results, project.id);
  const projectCard = projectResult && (
    <EvaluatorProjectResultCard
      result={projectResult}
      passed={projectResult.passed}
      partialNote={PARTIAL_NOTE}
    />
  );

  if (!viewer.canManage) {
    return (
      <>
        {projectCard}
        <FormResultsFallback bundle={bundle} />
      </>
    );
  }

  const consolidated = toPresentationConsolidated(results, {
    projectId: project.id,
    formId: bundle.evaluation.formId,
    formTitle: form.header?.title ?? form.title ?? null,
  });
  const completed = [...consolidated.entries, ...consolidated.ungradedEntries];

  return (
    <>
      {projectCard}
      {completed.length === 0 ? (
        <EvaluationStateNotice
          view={resolveNoCompletedEvaluationsState(
            consolidated.expectedEvaluators,
          )}
        />
      ) : (
        <>
          <ConsolidatedScoreSummary result={consolidated} hideDiscards />
          <PerEvaluatorBreakdown
            entries={completed}
            maxScore={consolidated.maxScore}
            hasGrade={consolidated.gradeMode !== "none"}
            canToggleDiscard={false}
            onViewDetails={(id) => navigateToViewEvaluation(id)}
          />
        </>
      )}
    </>
  );
};

export default PresentationEvaluationResults;
