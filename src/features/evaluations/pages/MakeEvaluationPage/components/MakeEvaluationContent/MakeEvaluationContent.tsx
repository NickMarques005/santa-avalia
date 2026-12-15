import React, { useCallback, useMemo } from "react";
import { useEvaluationData } from "@/app/contexts/local/evaluation-answering/EvaluationDataContext";
import { ResponseFormProviderGroup } from "@/app/contexts/local/response-form/ResponseFormProviderGroup/ResponseFormProviderGroup";
import { useResponseFormFeatures } from "@/shared/hooks/app-form/useResponseFormFeatures";
import { syncScoringWithSettings } from "@/shared/lib/scoring/sync";
import { resolveGradeMode } from "@/shared/lib/scoring/gradeMode";
import { DEFAULT_FORM_SETTINGS } from "@/shared/types/form/form-settings.types";
import { DEFAULT_FORM_SCORING_CONFIG } from "@/shared/types/form/form-scoring.types";
import {
  evaluationAnswersToFormResponses,
  evaluationAnswersToScoringData,
} from "@/features/evaluations/helpers/evaluationAnswers.helpers";
import { FormResponses, FormScoringData } from "@/shared/types/form/form.response.types";
import { useQueryClient } from "@tanstack/react-query";
import { useAutoSaveEvaluation } from "@/features/evaluations/services/useAutoSaveEvaluation.api";
import { evaluationDetailKey } from "@/features/evaluations/services/evaluationQueryKeys";
import { useEvaluationLock } from "@/app/contexts/local/evaluation-answering/EvaluationLockContext";
import type { EvaluationDetailResponse } from "@/features/evaluations/services/useGetEvaluationDetail.api";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import MakeEvaluationForm from "../MakeEvaluationForm";
import { ResponseAttachmentsProvider } from "@/app/contexts/local/response-form/ResponseAttachmentsContext";
import { EvaluationVideoPlaybackProvider } from "@/app/contexts/local/response-form/ResponseVideoPlaybackContext";
import type { EvaluationAttachment } from "@/shared/types/evaluation/evaluation.types";
import { EvaluationStateNotice } from "@/features/evaluations/components/_shared/EvaluationStateNotice";
import { resolveEvaluationLoadError } from "@/features/evaluations/helpers/evaluationStateView";
import { isScreenshotMock } from "@/features/evaluations/helpers/screenshotMock"; // TEMP screenshot

// Identidade estável: um `[]` novo a cada render refaria o valor do contexto de anexos.
const NO_ATTACHMENTS: EvaluationAttachment[] = [];

const MakeEvaluationContent: React.FC = () => {
  const queryClient = useQueryClient();
  const { bundle, isLoading, error } = useEvaluationData();
  const { isLocked, isRevising } = useEvaluationLock();
  const { mutateAsync: autoSaveEvaluation } = useAutoSaveEvaluation();

  const { features: baseFeatures } = useResponseFormFeatures({ settings: bundle?.form.settings });
  // Bloqueada (finalizada, descartada, fora da sessão, evento encerrado…): nada a salvar — o servidor recusaria.
  // Revisando uma enviada (apresentação): também sem autosave — desistir não pode mexer no que foi enviado.
  const features = useMemo(
    () => ({
      ...baseFeatures,
      autoSaveDraft: baseFeatures.autoSaveDraft && !isLocked && !isRevising,
      // Nota manual e comentário geral moram no painel de confirmação — sem ele não há onde preenchê-los.
      confirmBeforeSubmit:
        baseFeatures.confirmBeforeSubmit ||
        resolveGradeMode(bundle?.form.settings) === "manual" ||
        bundle?.form.settings?.evaluation?.allowGeneralComment !== false,
    }),
    [baseFeatures, isLocked, isRevising, bundle?.form.settings],
  );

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

  // Identidade estável — igual usePreviewAutoSaveManager (form-builder): só depende do id e das seções, NUNCA do
  // bundle inteiro (o cache do detalhe muda com socket/status/409 e isso não pode reagendar salvamentos).
  const evaluationId = bundle?.evaluation.id;
  const sections = bundle?.form.sections;
  const handleAutoSave = useCallback(
    (responses: FormResponses, scoringData?: FormScoringData) => {
      if (!evaluationId || !sections || isScreenshotMock()) return Promise.resolve(); // TEMP screenshot
      return autoSaveEvaluation({ evaluationId, sections, responses, scoringData });
    },
    [evaluationId, sections, autoSaveEvaluation],
  );

  // "Limpar respostas" apaga também no servidor (`answer: null` nas já salvas). Depois do ENVIO não se limpa nada —
  // o mesmo callback é chamado no sucesso do envio e a avaliação já está fechada.
  const handleClearDraft = useCallback(() => {
    if (!evaluationId) return;
    const cached = queryClient.getQueryData<EvaluationDetailResponse>([...evaluationDetailKey(evaluationId)]);
    if (cached?.data?.edit && !cached.data.edit.allowed) return;
    void handleAutoSave({}, {}).catch(() => undefined);
  }, [evaluationId, queryClient, handleAutoSave]);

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
    return <EvaluationStateNotice layout="page" view={resolveEvaluationLoadError(error)} />;
  }

  const { evaluation, form } = bundle;

  return (
    <ResponseFormProviderGroup
      // Entrar/sair da revisão remonta o formulário: cancelar volta às respostas enviadas.
      key={isRevising ? "revising" : "default"}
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
      initialGeneralComment={evaluation.generalFeedback}
      onAutoSave={handleAutoSave}
      clearAutoSave={handleClearDraft}
      shuffleSeed={evaluation.id}
    >
      <ResponseAttachmentsProvider
        evaluationId={evaluation.id}
        attachments={evaluation.attachments ?? NO_ATTACHMENTS}
        keepOnRemove={isRevising}
      >
        <EvaluationVideoPlaybackProvider evaluationId={evaluation.id}>
          <MakeEvaluationForm bundle={bundle} />
        </EvaluationVideoPlaybackProvider>
      </ResponseAttachmentsProvider>
    </ResponseFormProviderGroup>
  );
};

export default MakeEvaluationContent;
