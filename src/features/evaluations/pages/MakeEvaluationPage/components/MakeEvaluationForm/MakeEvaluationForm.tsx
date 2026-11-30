import React, { useMemo, useRef } from "react";
import clsx from "clsx";
import styles from "./MakeEvaluationForm.module.scss";
import { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import { EvaluationPageHeader } from "@/features/evaluations/components/_shared/EvaluationPageHeader";
import { EvaluationFooterBar } from "@/features/evaluations/components/_shared/EvaluationFooterBar";
import { useEvaluationLock } from "@/app/contexts/local/evaluation-answering/EvaluationLockContext";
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
import { countQuestionProgress } from "@/shared/lib/validation/response-form-validation";
import { parseManualFinalGrade } from "@/shared/lib/scoring/gradeMode";
import { FinalGradeField } from "@/features/evaluations/components/_shared/FinalGradeField";
import { useResponseAppFormNavigation } from "@/shared/hooks/app-form/useResponseAppFormNavigation";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { GeneralCommentField } from "@/features/evaluations/components/_shared/GeneralCommentField";
import JustificationFloatingPanel from "@/features/form-builder/components/PreviewPanelsGroup/panels/JustificationFloatingPanel";
import { GrSend } from "react-icons/gr";
import {
  LuArrowLeft,
  LuTrash2,
} from "react-icons/lu";
import { useSelfNoShow } from "@/features/evaluations/hooks/useSelfNoShow";
import { buildEventEvaluationsPath } from "@/features/evaluations/helpers/eventEvaluationsPath.helper";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import MakeEvaluationNotices from "../MakeEvaluationNotices";

interface MakeEvaluationFormProps {
  bundle: EvaluationDetailBundle;
}

const MakeEvaluationForm: React.FC<MakeEvaluationFormProps> = ({ bundle }) => {
  const { evaluation, form } = bundle;
  // Apresentação: sem resultado consolidado por enquanto e a saída volta para a página da apresentação.
  const presentation = bundle.presentation ?? null;
  const { navigateTo } = useNavigationHelper();
  const pageContentRef = useRef<HTMLDivElement>(null);

  const { navigateToViewEvaluation, navigateToEvaluationResults } =
    useEvaluationNavigation();

  const { isLocked } = useEvaluationLock();
  // Apresentação com "revisar após enviar": a enviada não mostra o aviso de bloqueio, e sim o banner de revisão.
  const revisionEnabled = !!presentation && !!bundle.revision?.enabled;
  const selfNoShow = useSelfNoShow(bundle);

  const { responses, updateResponse } = useResponseFormData();
  const { scoringData, updateScoringData } = useResponseScoringData();
  const { shuffledSections } = useQuestionShuffle();
  const { formEndInfo } = useFormSectionEndAction();
  const questionNumbering = useQuestionNumbering();
  const formProgressBar = useFormProgressBar();
  const {
    isEnabled: scoringEnabled,
    showWeightsToEvaluator,
    getQuestionScore,
  } = useResponseScoringCalculations();
  const { validationErrors, validationErrorMap, hasValidationErrors, focusValidationIssue } =
    useResponseFormValidation();
  const formClear = useResponseFormCleaning();
  const progress = useMemo(
    () => countQuestionProgress(shuffledSections, responses),
    [shuffledSections, responses],
  );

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

  // Nota digitada no painel de conclusão (modo manual) — vai pra tela de sucesso no lugar da pontuação calculada.
  const parsedFinalGrade =
    gradeMode === "manual"
      ? parseManualFinalGrade(manualFinalGrade, maxScore)
      : null;
  const manualFinalGradeData = parsedFinalGrade?.ok
    ? { value: parsedFinalGrade.value, max: maxScore }
    : undefined;

  const submitConfirmation = useSubmitConfirmation();

  const { sectionNavigation, questionNavigation } =
    useResponseAppFormNavigation({
      sections: shuffledSections,
      mode: form.settings?.experience.oneQuestionPerPage
        ? "pagination"
        : "section",
      formEndInfo,
    });

  const themeColorHex = getThemeColor(form.theme?.color ?? "blue");

  const handleConfirmSubmit = async () => {
    // Modo de nota manual: nota inválida mantém o painel aberto e mostra o erro no campo (antes de fechar).
    if (!validateManualFinalGrade()) return;
    submitConfirmation.closeConfirmation();
    const needsJustification = await checkScoring();
    if (!needsJustification) {
      await submitWithoutJustification();
    }
  };

  // Volta pra lista das minhas avaliações do evento (live ou Recursos, ver buildEventEvaluationsPath); apresentação
  // volta pra página dela; sem evento (não deveria acontecer), cai na visualização da avaliação.
  const handleBackToEvaluations = () => {
    if (presentation) return navigateTo(presentationPath(presentation.id));
    if (!bundle.event) return navigateToViewEvaluation(evaluation.id);
    return navigateTo(buildEventEvaluationsPath(bundle.event, true));
  };

  const questionNumberingConfig = questionNumbering.isEnabled
    ? { enabled: true, getQuestionNumber: questionNumbering.getQuestionNumber }
    : undefined;

  const finalQuestionNavigation = questionNavigation?.enabled
    ? questionNavigation
    : undefined;
  const finalSectionNavigation = sectionNavigation?.enabled
    ? sectionNavigation
    : undefined;

  return (
    <div
      className={clsx(styles.page, `theme-${form.theme?.color ?? "blue"}`)}
      style={
        { "--evaluation-theme-color": themeColorHex } as React.CSSProperties
      }
    >
      <EvaluationPageHeader
        breadcrumbLabel="Avaliações"
        pageTitle={form.header?.title ?? form.title}
        bundle={bundle}
        status={evaluation.status}
        onBack={() => window.history.back()}
        showTimer
      />

      <div
        ref={pageContentRef}
        className={clsx(styles.content, "theme-canvas-bg")}
      >
        {!isSubmitSuccess && (
          <MakeEvaluationNotices bundle={bundle} selfNoShow={selfNoShow} />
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
          readOnly={isLocked}
          showProgressBar={formProgressBar.isEnabled}
          showSubmitButton={false}
          questionNumbering={questionNumberingConfig}
          questionNavigation={finalQuestionNavigation}
          sectionNavigation={finalSectionNavigation}
          isSubmitSuccess={isSubmitSuccess}
          successTitle="Avaliação enviada com sucesso!"
          successDescription={
            revisionEnabled
              ? "Sua avaliação foi registrada. Você pode revisá-la e reenviar até a apresentação encerrar."
              : `Sua avaliação foi registrada e não pode mais ser editada. Enviou algo errado? Peça à organização ${presentation ? "da apresentação" : "do evento"} para reabri-la.`
          }
          exitFormLabel={
            presentation ? "Voltar à apresentação" : "Voltar às avaliações"
          }
          exitFormIcon={LuArrowLeft}
          onExitForm={handleBackToEvaluations}
          onViewResponse={() => navigateToViewEvaluation(evaluation.id)}
          scoringEnabled={scoringEnabled}
          showWeightsToEvaluator={showWeightsToEvaluator}
          getQuestionScore={getQuestionScore}
          scoringData={scoringData}
          onScoringChange={updateScoringData}
          showValidation={hasValidationErrors}
          validationErrors={validationErrors}
          validationErrorMap={validationErrorMap}
          onValidationErrorClick={focusValidationIssue}
          onSeeResultsClick={
            presentation
              ? undefined
              : () => navigateToEvaluationResults(evaluation.id)
          }
          scoreResult={scoreResult}
          manualFinalGrade={manualFinalGradeData}
        />
      </div>

      {selfNoShow.dialogs}
      {!isLocked && (
        <EvaluationFooterBar
          evaluatorName={
            bundle.assignedEvaluators.find(
              (e) => e.userId === evaluation.evaluatorId,
            )?.name ?? "Avaliador"
          }
          evaluatorAvatarUrl={
            bundle.assignedEvaluators.find(
              (e) => e.userId === evaluation.evaluatorId,
            )?.avatarUrl
          }
          evaluatorRoleLabel="Avaliador"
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
        description="Depois de finalizada, a avaliação não poderá mais ser editada."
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

export default MakeEvaluationForm;
