import React, { useCallback, useState } from "react";
import { useParams } from "react-router-dom";
import clsx from "clsx";
import { LuX } from "react-icons/lu";
import styles from "./EvaluationResultsPage.module.scss";
import { useGetEvaluationDetail } from "@/features/evaluations/services/useGetEvaluationDetail.api";
import { useGetConsolidatedResult } from "@/features/evaluations/services/useGetConsolidatedResult.api";
import { useGetProjectResult } from "@/features/evaluations/services/useGetEventResults.api";
import { useManageEvaluation } from "@/features/evaluations/services/useManageEvaluation.api";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import { SkeletonBox } from "@/shared/components/feedback/skeleton";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { EvaluationPageHeader } from "@/features/evaluations/components/_shared/EvaluationPageHeader";
import { EvaluationStateNotice } from "@/features/evaluations/components/_shared/EvaluationStateNotice";
import {
  RESULTS_LOAD_ERROR_VIEW,
  resolveEvaluationLoadError,
  resolveEvaluatorResultsState,
  resolveNoCompletedEvaluationsState,
} from "@/features/evaluations/helpers/evaluationStateView";
import ConsolidatedScoreSummary from "./components/ConsolidatedScoreSummary";
import PerEvaluatorBreakdown from "./components/PerEvaluatorBreakdown";
import FormResultsFallback from "./components/FormResultsFallback";
import EvaluatorProjectResultCard from "./components/EvaluatorProjectResultCard";
import PresentationEvaluationResults from "./components/PresentationEvaluationResults";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";
import type { ConsolidatedEntry, EvaluatorProjectResult } from "@/features/evaluations/types/evaluation.consolidation.types";

const EvaluationResultsPage: React.FC = () => {
  const { evaluationId } = useParams<{ evaluationId: string }>();
  const {
    data: bundle,
    isLoading: isBundleLoading,
    error: bundleError,
    refetch: refetchBundle,
  } = useGetEvaluationDetail(evaluationId);
  const { navigateToViewEvaluation } = useEvaluationNavigation();
  const { run: manageEvaluation, pendingVars } = useManageEvaluation();

  const [discardTarget, setDiscardTarget] = useState<ConsolidatedEntry | null>(
    null,
  );
  const [discardReason, setDiscardReason] = useState("");

  const canManage = bundle?.viewer.canManage ?? false;
  // Apresentação tem resultado próprio (PresentationEvaluationResults): nada das consultas do evento roda.
  const isPresentation = !!bundle?.presentation;
  const eventId = bundle?.evaluation.eventId ?? undefined;

  const {
    data: consolidated,
    isLoading: isConsolidatedLoading,
    error: consolidatedError,
    refetch: refetchConsolidated,
  } = useGetConsolidatedResult({
    eventId,
    projectId: bundle?.project.id,
    formAssignmentId: bundle?.formAssignment.id,
    enabled: canManage && !isPresentation,
  });

  // Avaliador (não gestão): resumo do projeto, quando o evento liberou (evaluation.resultsVisibleToEvaluators).
  const canViewProjectResult = !canManage && !isPresentation && (bundle?.viewer.canViewProjectResult ?? false);
  const {
    data: projectResult,
    isLoading: isProjectResultLoading,
    refetch: refetchProjectResult,
  } = useGetProjectResult<EvaluatorProjectResult>(eventId, bundle?.project.id, {
    enabled: canViewProjectResult,
  });

  const runAction = useCallback(
    async (
      entry: ConsolidatedEntry,
      action: "discard" | "restore",
      reason?: string,
    ) => {
      try {
        await manageEvaluation({
          action,
          evaluationId: entry.evaluationId,
          eventId,
          projectId: bundle?.project.id,
          reason,
        });
        requestToastService.success(
          action === "discard"
            ? "A avaliação saiu da nota consolidada."
            : "A avaliação voltou para a nota consolidada.",
        );
      } catch (error) {
        requestToastService.error(
          stripApiErrorPrefix(getRequestErrorMessage(error)) ||
            "Não foi possível concluir a ação.",
        );
      }
    },
    [manageEvaluation, eventId, bundle?.project.id],
  );

  const handleToggleDiscard = useCallback(
    (entry: ConsolidatedEntry, discarded: boolean) => {
      if (discarded) {
        setDiscardReason("");
        setDiscardTarget(entry);
        return;
      }
      void runAction(entry, "restore");
    },
    [runAction],
  );

  const handleTogglePublicFeedback = useCallback(
    async (entry: ConsolidatedEntry, hidden: boolean) => {
      try {
        await manageEvaluation({
          action: hidden ? "hide-public-feedback" : "show-public-feedback",
          evaluationId: entry.evaluationId,
          eventId,
          projectId: bundle?.project.id,
        });
        requestToastService.success(
          hidden
            ? "O comentário não aparece mais na página pública do projeto."
            : "O comentário voltou a aparecer na página pública do projeto.",
        );
      } catch (error) {
        requestToastService.error(
          stripApiErrorPrefix(getRequestErrorMessage(error)) ||
            "Não foi possível concluir a ação.",
        );
      }
    },
    [manageEvaluation, eventId, bundle?.project.id],
  );

  const handleConfirmDiscard = useCallback(async () => {
    if (!discardTarget) return;
    const target = discardTarget;
    setDiscardTarget(null);
    await runAction(target, "discard", discardReason);
  }, [discardTarget, discardReason, runAction]);

  if (
    isBundleLoading ||
    (canManage && !isPresentation && isConsolidatedLoading && !consolidated)
  ) {
    return (
      <FormBuilderLoaderBox
        size={120}
        loaderSize={50}
        message="Carregando resultados"
        showMessage
      />
    );
  }

  if (!bundle) {
    return <EvaluationStateNotice layout="page" view={resolveEvaluationLoadError(bundleError)} onRetry={refetchBundle} />;
  }

  const { evaluation, form } = bundle;
  const evaluatorResultsState = resolveEvaluatorResultsState(bundle);
  const themeColorHex = getThemeColor(form.theme?.color ?? "blue");

  return (
    <div
      className={clsx(styles.page, `theme-${form.theme?.color ?? "blue"}`)}
      style={
        { "--evaluation-theme-color": themeColorHex } as React.CSSProperties
      }
    >
      <EvaluationPageHeader
        breadcrumbLabel="Avaliações"
        pageTitle={`Resultados — ${form.header?.title ?? form.title}`}
        bundle={bundle}
        status={evaluation.status}
        onBack={() => window.history.back()}
      />

      <div className={styles.content}>
        <div className={styles.columns}>
          {isPresentation ? (
            <PresentationEvaluationResults bundle={bundle} />
          ) : !canManage ? (
            // As notas dos outros avaliadores são da organização; o avaliador vê a PRÓPRIA e, se o evento liberou
            // e já terminou, o resultado (nota e posição) do projeto.
            <>
              {evaluatorResultsState ? (
                <EvaluationStateNotice view={evaluatorResultsState} evaluationId={evaluation.id} />
              ) : projectResult ? (
                <EvaluatorProjectResultCard result={projectResult} />
              ) : isProjectResultLoading ? (
                <SkeletonBox height={180} radius={16} />
              ) : (
                <EvaluationStateNotice view={RESULTS_LOAD_ERROR_VIEW} onRetry={refetchProjectResult} />
              )}
              <FormResultsFallback bundle={bundle} />
            </>
          ) : !consolidated ? (
            <EvaluationStateNotice
              view={consolidatedError ? RESULTS_LOAD_ERROR_VIEW : resolveNoCompletedEvaluationsState()}
              onRetry={refetchConsolidated}
            />
          ) : consolidated.entries.length + consolidated.ungradedEntries.length === 0 ? (
            <EvaluationStateNotice view={resolveNoCompletedEvaluationsState(consolidated.expectedEvaluators)} />
          ) : (
            <>
              <ConsolidatedScoreSummary result={consolidated} />

              <PerEvaluatorBreakdown
                entries={[...consolidated.entries, ...consolidated.ungradedEntries]}
                maxScore={consolidated.maxScore}
                hasGrade={consolidated.gradeMode !== "none"}
                canToggleDiscard={consolidated.gradeMode !== "none"}
                onToggleDiscard={handleToggleDiscard}
                onTogglePublicFeedback={handleTogglePublicFeedback}
                onViewDetails={(id) => navigateToViewEvaluation(id)}
                pendingEvaluationId={pendingVars?.evaluationId ?? null}
              />
            </>
          )}
        </div>
      </div>

      <ConfirmationFloatingPanel
        isOpen={discardTarget !== null}
        onClose={() => setDiscardTarget(null)}
        onConfirm={handleConfirmDiscard}
        title="Descartar avaliação?"
        description={`A avaliação de ${discardTarget?.evaluatorName ?? "este avaliador"} sai da média, do ranking e dos destaques. Você pode restaurá-la depois.`}
        confirmText="Descartar"
        cancelText="Cancelar"
        icon={LuX}
        danger
      >
        <FormInputField
          id="discard-reason"
          value={discardReason}
          onChange={(event) => setDiscardReason(event.target.value)}
          maxLength={500}
          placeholder="Motivo (opcional, só a organização vê)"
          showTitle
          title="Motivo"
        />
      </ConfirmationFloatingPanel>
    </div>
  );
};

export default EvaluationResultsPage;
