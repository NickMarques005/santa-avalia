import React, { useCallback, useMemo, useRef } from "react";
import clsx from "clsx";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { GrSend } from "react-icons/gr";
import { LuArrowLeft, LuTrash2 } from "react-icons/lu";
import { ResponseFormProviderGroup } from "@/app/contexts/local/response-form/ResponseFormProviderGroup/ResponseFormProviderGroup";
import { ResponseVideoPlaybackProvider } from "@/app/contexts/local/response-form/ResponseVideoPlaybackContext";
import { useResponseFormData } from "@/app/contexts/local/response-form/ResponseFormDataContext";
import { useResponseScoringData } from "@/app/contexts/local/response-form/ResponseScoringDataContext";
import { useQuestionShuffle } from "@/app/contexts/local/response-form/QuestionShuffleContext";
import { useFormSectionEndAction } from "@/app/contexts/local/response-form/FormSectionEndActionContext";
import { useQuestionNumbering } from "@/app/contexts/local/response-form/QuestionNumberingContext";
import { useFormProgressBar } from "@/app/contexts/local/response-form/FormProgressBarContext";
import { useResponseScoringCalculations } from "@/app/contexts/local/response-form/ResponseScoringCalculationsContext";
import { useResponseFormValidation } from "@/app/contexts/local/response-form/ResponseFormValidationContext";
import { useResponseFormCleaning } from "@/app/contexts/local/response-form/ResponseFormCleaningContext";
import { useSubmitWithScoring } from "@/app/contexts/local/response-form/SubmitWithScoringContext";
import { useSubmitConfirmation } from "@/app/contexts/local/response-form/SubmitConfirmationContext";
import type { SubmitResponseFormParams } from "@/shared/hooks/app-form/useAppFormSubmission";
import { useResponseFormFeatures } from "@/shared/hooks/app-form/useResponseFormFeatures";
import { useResponseAppFormNavigation } from "@/shared/hooks/app-form/useResponseAppFormNavigation";
import { countQuestionProgress } from "@/shared/lib/validation/response-form-validation";
import { syncScoringWithSettings } from "@/shared/lib/scoring/sync";
import { parseManualFinalGrade } from "@/shared/lib/scoring/gradeMode";
import { DEFAULT_FORM_SETTINGS } from "@/features/form/types/form-settings.types";
import { DEFAULT_FORM_SCORING_CONFIG } from "@/features/form/types/form-scoring.types";
import type { FormResponses, FormScoringData } from "@/features/form/types/form.response.types";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import {
  evaluationAnswersToFormResponses,
  evaluationAnswersToScoringData,
} from "@/features/evaluations/helpers/evaluationAnswers.helpers";
import { EvaluationFooterBar } from "@/features/evaluations/components/_shared/EvaluationFooterBar";
import { GeneralCommentField } from "@/features/evaluations/components/_shared/GeneralCommentField";
import { FinalGradeField } from "@/features/evaluations/components/_shared/FinalGradeField";
import JustificationFloatingPanel from "@/features/form-builder/components/PreviewPanelsGroup/panels/JustificationFloatingPanel";
import formStyles from "@/features/evaluations/pages/MakeEvaluationPage/components/MakeEvaluationForm/MakeEvaluationForm.module.scss";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { fetchVideoPlayback } from "@/resources/api/services/storage/videos/videoUpload.api";
import {
  externalOverviewKey,
  saveExternalDraft,
  submitExternalEvaluation,
  useExternalTarget,
} from "../services/externalEvaluation.api";
import { externalInvitePath } from "../constants/externalEvaluationPaths";
import ExternalStateScreen, { ExternalLoading } from "../components/ExternalStateScreen";
import ExternalPageHeader from "../components/ExternalPageHeader";
import { externalCelebrationToast } from "../components/ExternalCelebrationToast";
import { resolveExternalError } from "../helpers/externalError.helper";
import type { ExternalInviteOverview, ExternalTargetBundle } from "../types/externalEvaluation.types";
import type { Response } from "@/shared/types/api/response.types";
import styles from "../externalEvaluation.module.scss";

interface ExternalFormProps {
  bundle: ExternalTargetBundle;
  readOnly: boolean;
  onBack: () => void;
}

/** Miolo da tela: mesmos campos/painéis da avaliação do membro, sem lock/timer/socket/anexos/navegação do app. */
const ExternalEvaluationForm: React.FC<ExternalFormProps> = ({ bundle, readOnly, onBack }) => {
  const { form, evaluation, evaluator, project } = bundle;
  const withAccount = bundle.identity.mode === "account";
  const pageContentRef = useRef<HTMLDivElement>(null);

  const { responses, updateResponse } = useResponseFormData();
  const { scoringData, updateScoringData } = useResponseScoringData();
  const { shuffledSections } = useQuestionShuffle();
  const { formEndInfo } = useFormSectionEndAction();
  const questionNumbering = useQuestionNumbering();
  const formProgressBar = useFormProgressBar();
  const { isEnabled: scoringEnabled, showWeightsToEvaluator, getQuestionScore } = useResponseScoringCalculations();
  const { validationErrors, validationErrorMap, hasValidationErrors, focusValidationIssue } = useResponseFormValidation();
  const formClear = useResponseFormCleaning();
  const submitConfirmation = useSubmitConfirmation();
  const progress = useMemo(() => countQuestionProgress(shuffledSections, responses), [shuffledSections, responses]);

  const {
    isSubmitting,
    isSubmitSuccess,
    requiresJustification,
    scoreResult,
    justificationScore,
    checkScoring,
    submitWithoutJustification,
    submitWithJustification,
    cancelSubmitJustification,
    handleStartFormSubmission,
    gradeMode,
    maxScore,
    manualFinalGrade,
    validateManualFinalGrade,
  } = useSubmitWithScoring();

  const parsedFinalGrade = gradeMode === "manual" ? parseManualFinalGrade(manualFinalGrade, maxScore) : null;
  const manualFinalGradeData = parsedFinalGrade?.ok ? { value: parsedFinalGrade.value, max: maxScore } : undefined;

  const { sectionNavigation, questionNavigation } = useResponseAppFormNavigation({
    sections: shuffledSections,
    mode: form.settings?.experience.oneQuestionPerPage ? "pagination" : "section",
    formEndInfo,
  });

  const handleConfirmSubmit = async () => {
    if (!validateManualFinalGrade()) return;
    submitConfirmation.closeConfirmation();
    const needsJustification = await checkScoring();
    if (!needsJustification) await submitWithoutJustification();
  };

  return (
    <div
      className={clsx(formStyles.page, `theme-${form.theme?.color ?? "blue"}`)}
      style={{ "--evaluation-theme-color": getThemeColor(form.theme?.color ?? "blue") } as React.CSSProperties}
    >
      <div ref={pageContentRef} className={clsx(formStyles.content, "theme-canvas-bg")}>
        <div className={formStyles.lockBanner}>
          <InfoMessage dismissible={false}
            variant="default"
            title={`${project.name} · ${form.title}`}
            description={withAccount ? `Avaliando com a sua conta (${evaluator.name}).` : `Avaliando como ${evaluator.name} (avaliador externo).`}
            compact
          />
        </div>
        {readOnly && bundle.edit.message && !isSubmitSuccess && (
          <div className={formStyles.lockBanner}>
            <InfoMessage dismissible={false} variant="warning" title="Somente leitura" description={bundle.edit.message} compact />
          </div>
        )}
        {!readOnly && evaluation?.reopenReason && evaluation.status === "in_progress" && !isSubmitSuccess && (
          <div className={formStyles.lockBanner}>
            <InfoMessage dismissible={false}
              variant="default"
              title="Avaliação reaberta pela organização"
              description={`Suas respostas foram mantidas — revise e envie de novo. Motivo: ${evaluation.reopenReason}`}
              compact
            />
          </div>
        )}
        <FormResponseRenderer
          pageContentRef={pageContentRef}
          header={form.header}
          sections={shuffledSections}
          responses={responses}
          onResponseChange={updateResponse}
          onSubmit={handleStartFormSubmission}
          onClear={formClear.openConfirmation}
          themeColor={form.theme?.color}
          readOnly={readOnly}
          showProgressBar={formProgressBar.isEnabled}
          showSubmitButton={false}
          questionNumbering={questionNumbering.isEnabled ? { enabled: true, getQuestionNumber: questionNumbering.getQuestionNumber } : undefined}
          questionNavigation={questionNavigation?.enabled ? questionNavigation : undefined}
          sectionNavigation={sectionNavigation?.enabled ? sectionNavigation : undefined}
          isSubmitSuccess={isSubmitSuccess}
          successTitle="Avaliação enviada com sucesso!"
          successDescription={
            withAccount
              ? `Registrada na sua conta (${evaluator.name}) — ela aparece em Minhas avaliações. Enviou algo errado? Peça à organização para reabri-la.`
              : `Registrada em nome de ${evaluator.name} (${evaluator.email}). Enviamos uma cópia das suas respostas para esse e-mail. Enviou algo errado? Peça à organização para reabri-la.`
          }
          exitFormLabel="Voltar aos projetos"
          exitFormIcon={LuArrowLeft}
          onExitForm={onBack}
          scoringEnabled={scoringEnabled}
          showWeightsToEvaluator={showWeightsToEvaluator}
          getQuestionScore={getQuestionScore}
          scoringData={scoringData}
          onScoringChange={updateScoringData}
          showValidation={hasValidationErrors}
          validationErrors={validationErrors}
          validationErrorMap={validationErrorMap}
          onValidationErrorClick={focusValidationIssue}
          scoreResult={scoreResult}
          manualFinalGrade={manualFinalGradeData}
        />
      </div>

      {!readOnly && !isSubmitSuccess && (
        <EvaluationFooterBar
          evaluatorName={evaluator.name}
          evaluatorRoleLabel="Avaliador externo"
          onFinalize={handleStartFormSubmission}
          progress={formProgressBar.isEnabled ? progress : undefined}
          isSubmitting={isSubmitting}
        />
      )}

      <ConfirmationFloatingPanel
        isOpen={submitConfirmation.isModalOpen}
        onClose={submitConfirmation.closeConfirmation}
        onConfirm={handleConfirmSubmit}
        isLoading={false}
        title="Concluir avaliação"
        description={`Confirme: a avaliação será registrada em nome de ${evaluator.name} (${evaluator.email}) e não poderá mais ser editada.`}
        confirmText="Concluir"
        cancelText="Cancelar"
        icon={GrSend}
      >
        {gradeMode === "manual" && <FinalGradeField />}
        <GeneralCommentField />
      </ConfirmationFloatingPanel>

      <JustificationFloatingPanel
        isOpen={requiresJustification}
        onClose={cancelSubmitJustification}
        onSubmit={submitWithJustification}
        isLoading={isSubmitting}
        scoreResult={justificationScore}
        themeColor={form.theme?.color}
      />

      <ConfirmationFloatingPanel
        isOpen={formClear.isConfirmationOpen}
        onClose={formClear.closeConfirmation}
        onConfirm={formClear.handleClearAllWithConfirmation}
        isLoading={formClear.isClearing}
        title="Limpar respostas?"
        description="Todas as respostas preenchidas nesta avaliação serão removidas. Não será possível desfazer esta ação."
        confirmText="Limpar"
        cancelText="Cancelar"
        icon={LuTrash2}
        danger
      />
    </div>
  );
};

/** `/avaliar/:token/:projectId/:formId` — responder um projeto pelo magic link. */
const ExternalEvaluationPage: React.FC = () => {
  const { token = "", projectId = "", formId = "" } = useParams<{ token: string; projectId: string; formId: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data, error, isLoading } = useExternalTarget(token, projectId, formId);
  const bundle = data?.data;

  const readOnly = !bundle?.edit.allowed;
  const { features: baseFeatures } = useResponseFormFeatures({ settings: bundle?.form.settings });
  const features = useMemo(
    () => ({
      ...baseFeatures,
      autoSaveDraft: baseFeatures.autoSaveDraft && !readOnly,
      // Painel de confirmação sempre: é nele que o externo confere em nome de quem a avaliação será registrada.
      confirmBeforeSubmit: true,
    }),
    [baseFeatures, readOnly],
  );

  const scoringConfig = useMemo(() => {
    const settings = bundle?.form.settings ?? DEFAULT_FORM_SETTINGS;
    const { enabled, maxScore, scale } = syncScoringWithSettings(settings);
    return { ...(bundle?.form.scoring ?? DEFAULT_FORM_SCORING_CONFIG), enabled, maxScore, scale };
  }, [bundle]);

  const answers = bundle?.evaluation?.answers;
  const initialResponses = useMemo(() => (answers ? evaluationAnswersToFormResponses(answers) : undefined), [answers]);
  const initialScoringData = useMemo(() => (answers ? evaluationAnswersToScoringData(answers) : undefined), [answers]);

  // Identidade estável (como no avaliador membro): só depende do alvo e das seções, nunca do bundle inteiro.
  const sections = bundle?.form.sections;
  const seed = bundle?.evaluation ?? null;
  const target = useMemo(() => ({ token, projectId, formId }), [token, projectId, formId]);

  const handleAutoSave = useCallback(
    (responses: FormResponses, scoringData?: FormScoringData) =>
      sections ? saveExternalDraft(target, { sections, responses, scoringData, seed }) : Promise.resolve(),
    [target, sections, seed],
  );

  // O provider chama `clearAutoSave` também no SUCESSO do envio — aí não há o que limpar (a avaliação já fechou).
  const submittedRef = useRef(false);
  const handleClearDraft = useCallback(() => {
    if (readOnly || submittedRef.current) return;
    void handleAutoSave({}, {}).catch(() => undefined);
  }, [readOnly, handleAutoSave]);

  /**
   * Toast de "avaliação enviada" e, se era a última pendente do convite, o de "tudo concluído". O progresso vem da
   * lista do convite já em cache (quem abre direto pelo link do projeto só vê o primeiro, sem contagem).
   */
  const celebrate = () => {
    const targets = queryClient.getQueryData<Response<ExternalInviteOverview>>([...externalOverviewKey(token)])?.data?.targets;
    const total = targets?.length;
    const done = targets?.filter((item) => item.state === "completed" || (item.projectId === projectId && item.formId === formId)).length;
    externalCelebrationToast.submitted({ projectName: bundle?.project.name ?? "o projeto", done, total });
    if (total && done === total) externalCelebrationToast.allDone({ total });
  };

  const handleSubmit = useCallback(
    async ({ responses, scoringData, generalComment, finalGrade }: SubmitResponseFormParams) => {
      if (!sections) return;
      await submitExternalEvaluation(target, { sections, responses, scoringData, generalFeedback: generalComment, finalGrade, seed });
      submittedRef.current = true;
      celebrate();
      void queryClient.invalidateQueries({ queryKey: [...externalOverviewKey(token)] });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- celebrate só lê o cache/bundle do momento do envio
    [target, sections, seed, queryClient, token],
  );

  const fetchPlayback = useCallback(
    (videoId: string) => fetchVideoPlayback({ kind: "external", token, projectId, formId }, videoId),
    [token, projectId, formId],
  );

  const backToList = useCallback(() => navigate(externalInvitePath(token)), [navigate, token]);

  if (isLoading) return <ExternalLoading message="Carregando avaliação…" />;
  if (error || !bundle) {
    return (
      <ExternalStateScreen view={resolveExternalError(error)}>
        <Button variant="outline" scheme="neutral" leftIcon={LuArrowLeft} onClick={backToList}>
          Voltar aos projetos
        </Button>
      </ExternalStateScreen>
    );
  }

  return (
    <div className={styles.shell}>
      <ExternalPageHeader context={bundle.context} evaluatorName={bundle.evaluator.name} onBack={backToList} />
      <ResponseFormProviderGroup
        sections={bundle.form.sections}
        features={features}
        formSettings={bundle.form.settings ?? DEFAULT_FORM_SETTINGS}
        scoringConfig={scoringConfig}
        // Chave da sessão de resposta (rascunho/resultado/submit) — o alvo do convite, não um id de Evaluation.
        formId={`external:${projectId}:${formId}`}
        isPreview={false}
        initialResponses={initialResponses}
        initialScoringData={initialScoringData}
        initialGeneralComment={bundle.evaluation?.generalFeedback}
        onAutoSave={handleAutoSave}
        clearAutoSave={handleClearDraft}
        onSubmit={handleSubmit}
        shuffleSeed={`${projectId}:${formId}`}
      >
        <ResponseVideoPlaybackProvider fetchPlayback={fetchPlayback}>
          <ExternalEvaluationForm bundle={bundle} readOnly={readOnly} onBack={backToList} />
        </ResponseVideoPlaybackProvider>
      </ResponseFormProviderGroup>
    </div>
  );
};

export default ExternalEvaluationPage;
