import React, { useCallback } from "react";
import { useParams } from "react-router-dom";
import clsx from "clsx";
import styles from "./EvaluationResultsPage.module.scss";
import { useGetEvaluationDetail } from "@/features/evaluations/services/evaluationDetail.service";
import {
  useGetConsolidatedResult,
  useGetFormAssignmentEvaluations,
  useDiscardEvaluation,
} from "@/features/evaluations/services/evaluationConsolidation.service";
import { LIVE_EVALUATORS } from "@/features/events/mocks/live/liveEventFixtures";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { EvaluationPageHeader } from "@/features/evaluations/components/_shared/EvaluationPageHeader";
import ConsolidatedScoreSummary from "./components/ConsolidatedScoreSummary";
import PerEvaluatorBreakdown from "./components/PerEvaluatorBreakdown";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import { DEFAULT_FORM_SETTINGS } from "@/features/form/types/form-settings.types";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";

const EVALUATOR_ROLE_LABELS: Record<string, string> = {
  avaliador: "Avaliador",
  organizador: "Organizador",
};

const EvaluationResultsPage: React.FC = () => {
  const { evaluationId } = useParams<{ evaluationId: string }>();
  const { data: bundle, isLoading: isBundleLoading } =
    useGetEvaluationDetail(evaluationId);

  const formAssignmentId = bundle?.formAssignment.id;
  const round = bundle?.evaluation.round ?? 1;

  const {
    data: consolidatedResult,
    isLoading: isConsolidatedLoading,
    refetch: refetchConsolidated,
  } = useGetConsolidatedResult(formAssignmentId, round);
  const { data: evaluations, isLoading: isEvaluationsLoading } =
    useGetFormAssignmentEvaluations(formAssignmentId, round);
  const { setDiscarded, isPending } = useDiscardEvaluation();
  const { navigateToViewEvaluation } = useEvaluationNavigation();
  const [pendingEvaluationId, setPendingEvaluationId] = React.useState<
    string | null
  >(null);

  const handleToggleDiscard = useCallback(
    async (targetEvaluationId: string, discarded: boolean) => {
      setPendingEvaluationId(targetEvaluationId);
      await setDiscarded(targetEvaluationId, discarded);
      await refetchConsolidated();
      setPendingEvaluationId(null);
    },
    [setDiscarded, refetchConsolidated],
  );

  const isLoading =
    isBundleLoading || isConsolidatedLoading || isEvaluationsLoading;

  if (isLoading && !bundle) {
    return (
      <FormBuilderLoaderBox
        size={120}
        loaderSize={50}
        message="Carregando resultados"
        showMessage
      />
    );
  }

  if (!bundle || !consolidatedResult) {
    return (
      <EmptyStateFallback
        title="Resultados não encontrados"
        description="Ainda não há resultados consolidados para esta avaliação."
        illustrationSrc={
          images.state_images.illustrations.large_not_found
        }
        illustrationAlt="Resultados não encontrados"
        size="medium"
      />
    );
  }

  const { evaluation, form } = bundle;
  const themeColorHex = getThemeColor(form.theme?.color ?? "blue");
  const maxScore = (form.settings ?? DEFAULT_FORM_SETTINGS).evaluation.maxScore;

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
          <ConsolidatedScoreSummary
            result={consolidatedResult}
            maxScore={maxScore}
          />

          <PerEvaluatorBreakdown
            evaluations={evaluations}
            outliers={consolidatedResult.outliers}
            maxScore={maxScore}
            evaluatorName={(id) => LIVE_EVALUATORS[id]?.name ?? id}
            evaluatorAvatar={(id) => LIVE_EVALUATORS[id]?.avatarUrl}
            evaluatorRole={(id) => {
              const role = LIVE_EVALUATORS[id]?.role;
              return role ? (EVALUATOR_ROLE_LABELS[role] ?? role) : undefined;
            }}
            onToggleDiscard={handleToggleDiscard}
            onViewDetails={(id) => navigateToViewEvaluation(id)}
            pendingEvaluationId={isPending ? pendingEvaluationId : null}
          />
        </div>
      </div>
    </div>
  );
};

export default EvaluationResultsPage;
