import React, { useCallback, useMemo } from "react";
import { useEvaluationData } from "@/app/contexts/local/evaluation-answering/EvaluationDataContext";
import { ResponseFormProviderGroup } from "@/app/contexts/local/response-form/ResponseFormProviderGroup/ResponseFormProviderGroup";
import { useResponseFormFeatures } from "@/shared/hooks/app-form/useResponseFormFeatures";
import { syncScoringWithSettings } from "@/shared/lib/scoring/sync";
import { DEFAULT_FORM_SETTINGS } from "@/features/form/types/form-settings.types";
import { DEFAULT_FORM_SCORING_CONFIG } from "@/features/form/types/form-scoring.types";
import {
  evaluationAnswersToFormResponses,
  evaluationAnswersToScoringData,
} from "@/features/evaluations/helpers/evaluationAnswers.helpers";
import { FormResponses, FormScoringData } from "@/features/form/types/form.response.types";
import { useAutoSaveEvaluation } from "@/features/evaluations/services";
import { clearEvaluationDraft } from "@/features/evaluations/services/evaluationDraftStore";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import MakeEvaluationForm from "../MakeEvaluationForm";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { LuArrowLeft } from "react-icons/lu";

const MakeEvaluationContent: React.FC = () => {
  const { bundle, isLoading, error } = useEvaluationData();
  const { mutateAsync: autoSaveEvaluation } = useAutoSaveEvaluation();

  const { features } = useResponseFormFeatures({ settings: bundle?.form.settings });

  const scoringConfig = useMemo(() => {
    const settings = bundle?.form.settings ?? DEFAULT_FORM_SETTINGS;
    const { enabled, maxScore, scale } = syncScoringWithSettings(settings);
    return { ...(bundle?.form.scoring ?? DEFAULT_FORM_SCORING_CONFIG), enabled, maxScore, scale };
  }, [bundle]);

  const initialResponses = useMemo(
    () => (bundle ? evaluationAnswersToFormResponses(bundle.evaluation.answers) : undefined),
    [bundle],
  );
  const initialScoringData = useMemo(
    () => (bundle ? evaluationAnswersToScoringData(bundle.evaluation.answers) : undefined),
    [bundle],
  );

  // Identidade estável — igual usePreviewAutoSaveManager (form-builder):
  // AutoSaveProvider reagenda o debounce sempre que `onSave` muda de
  // referência, então uma arrow inline aqui reiniciaria o timer a cada
  // render (não só quando responses/scoringData mudam de verdade).
  const handleAutoSave = useCallback(
    (responses: FormResponses, scoringData?: FormScoringData) => {
      if (!bundle) return Promise.resolve();
      return autoSaveEvaluation({
        evaluationId: bundle.evaluation.id,
        sections: bundle.form.sections,
        responses,
        scoringData,
      });
    },
    [bundle, autoSaveEvaluation],
  );

  if (isLoading) {
    return (
      <FormBuilderLoaderBox
        size={120}
        loaderSize={50}
        message="Carregando avaliação"
        showMessage
      />
    );
  }

  if (error || !bundle) {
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

  return (
    <ResponseFormProviderGroup
      sections={form.sections}
      features={features}
      formSettings={form.settings ?? DEFAULT_FORM_SETTINGS}
      scoringConfig={scoringConfig}
      // `formId` aqui é o id da Evaluation (não do Form) — response-form
      // usa esse valor só como chave de identificação da sessão de
      // resposta (rascunho/resultado/submit), e é exatamente essa a chave
      // que autosave/submit precisam (1 Evaluation por avaliador).
      formId={evaluation.id}
      isPreview={false}
      initialResponses={initialResponses}
      initialScoringData={initialScoringData}
      onAutoSave={handleAutoSave}
      clearAutoSave={() => clearEvaluationDraft(evaluation.id)}
      shuffleSeed={evaluation.id}
    >
      <MakeEvaluationForm bundle={bundle} />
    </ResponseFormProviderGroup>
  );
};

export default MakeEvaluationContent;
