import React, { useMemo, useRef } from "react";
import { useParams } from "react-router-dom";
import clsx from "clsx";
import styles from "./ViewEvaluationPage.module.scss";
import { useGetEvaluationDetail } from "@/features/evaluations/services";
import { evaluationAnswersToFormResponses, evaluationAnswersToScoringData } from "@/features/evaluations/helpers/evaluationAnswers.helpers";
import { useAppFormScoringCalculations } from "@/shared/hooks/app-form/useAppFormScoringCalculations";
import { syncScoringWithSettings } from "@/shared/lib/scoring/sync";
import { DEFAULT_FORM_SETTINGS } from "@/features/form/types/form-settings.types";
import { DEFAULT_FORM_SCORING_CONFIG } from "@/features/form/types/form-scoring.types";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { EvaluationPageHeader } from "@/features/evaluations/components/_shared/EvaluationPageHeader";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { LuArrowLeft } from "react-icons/lu";

const ViewEvaluationPage: React.FC = () => {
  const { evaluationId } = useParams<{ evaluationId: string }>();
  const { data: bundle, isLoading } = useGetEvaluationDetail(evaluationId);
  const { navigateToEvaluationResults } = useEvaluationNavigation();
  const pageContentRef = useRef<HTMLDivElement>(null);

  const responses = useMemo(
    () => (bundle ? evaluationAnswersToFormResponses(bundle.evaluation.answers) : {}),
    [bundle],
  );
  const scoringData = useMemo(
    () => (bundle ? evaluationAnswersToScoringData(bundle.evaluation.answers) : {}),
    [bundle],
  );

  const formSettings = bundle?.form.settings ?? DEFAULT_FORM_SETTINGS;
  const scoringConfig = useMemo(() => {
    const { enabled, maxScore, scale } = syncScoringWithSettings(formSettings);
    return { ...(bundle?.form.scoring ?? DEFAULT_FORM_SCORING_CONFIG), enabled, maxScore, scale };
  }, [bundle, formSettings]);

  const { calculateFormScore } = useAppFormScoringCalculations({
    formId: bundle?.form.id ?? null,
    sections: bundle?.form.sections ?? [],
    responses,
    scoringData,
    formSettings,
    scoringConfig,
    isPreview: false,
  });

  const scoreResult = useMemo(
    () => (scoringConfig.enabled ? calculateFormScore() : null),
    [scoringConfig.enabled, calculateFormScore],
  );

  if (isLoading) {
    return <FormBuilderLoaderBox size={120} loaderSize={50} message="Carregando avaliação" showMessage />;
  }

  if (!bundle) {
    return (
      <EmptyStateFallback
        title="Avaliação não encontrada"
        description="Essa avaliação não existe ou você não tem acesso a ela."
        illustrationSrc={images.state_images.illustrations.medium_no_results_found}
        illustrationAlt="Avaliação não encontrada"
        size="medium"
        cta={
          <ButtonLink
            to={CompleteEvaluationsPaths.ROOT}
            variant="outline"
            scheme="neutral"
            leftIcon={LuArrowLeft}
          >
            Voltar para avaliações
          </ButtonLink>
        }
      />
    );
  }

  const { evaluation, form } = bundle;
  const themeColorHex = getThemeColor(form.theme?.color ?? "blue");

  return (
    <div
      className={clsx(styles.page, `theme-${form.theme?.color ?? "blue"}`)}
      style={{ "--evaluation-theme-color": themeColorHex } as React.CSSProperties}
    >
      <EvaluationPageHeader
        breadcrumbLabel="Avaliações"
        pageTitle={form.header?.title ?? form.title}
        bundle={bundle}
        status={evaluation.status}
        onBack={() => window.history.back()}
      />

      <div ref={pageContentRef} className={clsx(styles.content, "theme-canvas-bg")}>
        <FormResponseRenderer
          pageContentRef={pageContentRef}
          header={form.header}
          sections={form.sections}
          responses={responses}
          onResponseChange={() => {}}
          onSubmit={() => {}}
          onClear={() => {}}
          themeColor={form.theme?.color}
          readOnly
          showProgressBar={false}
          scoringEnabled={scoringConfig.enabled}
          showWeightsToEvaluator={formSettings.evaluation.showWeightsToEvaluator}
          scoringData={scoringData}
          onScoringChange={() => {}}
          showValidation={false}
          validationErrors={[]}
          validationErrorMap={{}}
          scoreResult={scoreResult}
          onSeeResultsClick={() => navigateToEvaluationResults(evaluation.id)}
        />
      </div>
    </div>
  );
};

export default ViewEvaluationPage;
