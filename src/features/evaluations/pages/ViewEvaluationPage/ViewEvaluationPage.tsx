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
import { buildActiveSections, resolveFormFlow, toAnswersByQuestionId } from "@/shared/lib/form-flow/formFlow";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import { EvaluationPageHeader } from "@/features/evaluations/components/_shared/EvaluationPageHeader";
import { EvaluationStateNotice } from "@/features/evaluations/components/_shared/EvaluationStateNotice";
import { resolveEvaluationLoadError, resolveViewEvaluationState } from "@/features/evaluations/helpers/evaluationStateView";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { ResponseAttachmentsProvider } from "@/app/contexts/local/response-form/ResponseAttachmentsContext";
import { EvaluationVideoPlaybackProvider } from "@/app/contexts/local/response-form/ResponseVideoPlaybackContext";
import type { EvaluationAttachment } from "@/features/evaluations/types/evaluation.types";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { LuChartColumn } from "react-icons/lu";

// Identidade estável: um `[]` novo a cada render refaria o valor do contexto de anexos.
const NO_ATTACHMENTS: EvaluationAttachment[] = [];

const ViewEvaluationPage: React.FC = () => {
  const { evaluationId } = useParams<{ evaluationId: string }>();
  const { data: bundle, isLoading, error, refetch } = useGetEvaluationDetail(evaluationId);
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

  // Só o caminho que o avaliador percorreu (seções puladas e perguntas ocultas não aparecem como "sem resposta").
  const visibleSections = useMemo(() => {
    const sections = bundle?.form.sections ?? [];
    return buildActiveSections(sections, resolveFormFlow(sections, toAnswersByQuestionId(responses)));
  }, [bundle, responses]);

  const scoreResult = useMemo(
    () => (scoringConfig.enabled ? calculateFormScore() : null),
    [scoringConfig.enabled, calculateFormScore],
  );

  if (isLoading) {
    return <FormBuilderLoaderBox size={120} loaderSize={50} message="Carregando avaliação" showMessage />;
  }

  if (!bundle) {
    return <EvaluationStateNotice layout="page" view={resolveEvaluationLoadError(error)} onRetry={refetch} />;
  }

  const { evaluation, form } = bundle;
  const themeColorHex = getThemeColor(form.theme?.color ?? "blue");
  const stateView = resolveViewEvaluationState(bundle);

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

      {/* Gestor olhando o rascunho de outro avaliador: o autosave continua e as respostas ainda podem mudar. */}
      {evaluation.status === "in_progress" && !bundle.viewer.isEvaluator && (
        <div className={styles.draftNotice} role="status">
          <span>Avaliação em andamento: as respostas ainda podem mudar. A tela se atualiza sozinha.</span>
          <Button scheme="neutral" variant="outline" size="xs" onClick={refetch}>
            Atualizar
          </Button>
        </div>
      )}

      {evaluation.status === "completed" && (
        <div className={styles.completedNotice} role="status">
          <span>
            Avaliação finalizada: você está vendo as respostas enviadas.
            {/* Só a organização reabre — o avaliador sem gestão é orientado a pedir. */}
            {bundle.viewer.isEvaluator && !bundle.viewer.canManage && bundle.event?.status === "in_progress" && " Precisa corrigir algo? Peça à organização para reabri-la."}
          </span>
          <ButtonLink
            to={CompleteEvaluationsPaths.EVALUATION_RESULTS.replace(":evaluationId", encodeURIComponent(evaluation.id))}
            variant="outline"
            scheme="neutral"
            size="xs"
            leftIcon={LuChartColumn}
          >
            Ver resultados
          </ButtonLink>
        </div>
      )}

      {evaluation.discarded && (
        <div className={styles.draftNotice} role="status">
          {bundle.viewer.canManage
            ? `Avaliação descartada: ela não entra na nota do projeto.${evaluation.discardReason ? ` Motivo: ${evaluation.discardReason}` : ""}`
            : "A organização descartou esta avaliação: ela não entra na nota do projeto."}
        </div>
      )}

      {stateView ? (
        <div className={styles.content}>
          <EvaluationStateNotice view={stateView} evaluationId={evaluation.id} />
        </div>
      ) : (
      <div ref={pageContentRef} className={clsx(styles.content, "theme-canvas-bg")}>
        <ResponseAttachmentsProvider evaluationId={evaluation.id} attachments={evaluation.attachments ?? NO_ATTACHMENTS}>
        <EvaluationVideoPlaybackProvider evaluationId={evaluation.id}>
        <FormResponseRenderer
          pageContentRef={pageContentRef}
          header={form.header}
          sections={visibleSections}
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
        </EvaluationVideoPlaybackProvider>
        </ResponseAttachmentsProvider>
      </div>
      )}
    </div>
  );
};

export default ViewEvaluationPage;
