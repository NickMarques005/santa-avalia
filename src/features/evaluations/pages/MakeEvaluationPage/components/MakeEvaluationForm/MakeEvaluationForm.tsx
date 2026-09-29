import React, { useRef } from "react";
import clsx from "clsx";
import styles from "./MakeEvaluationForm.module.scss";
import { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import { EvaluationPageHeader } from "@/features/evaluations/components/_shared/EvaluationPageHeader";
import { EvaluationFooterBar } from "@/features/evaluations/components/_shared/EvaluationFooterBar";
import { EvaluationAutoSaveBadge } from "@/features/evaluations/components/_shared/EvaluationAutoSaveBadge";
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
import { useAutoSave } from "@/app/contexts/local/response-form/AutoSaveContext";
import { useResponseAppFormNavigation } from "@/shared/hooks/app-form/useResponseAppFormNavigation";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import JustificationFloatingPanel from "@/features/form-builder/components/PreviewPanelsGroup/panels/JustificationFloatingPanel";
import { GrSend } from "react-icons/gr";
import { LuTrash2 } from "react-icons/lu";

interface MakeEvaluationFormProps {
  bundle: EvaluationDetailBundle;
}

const MakeEvaluationForm: React.FC<MakeEvaluationFormProps> = ({ bundle }) => {
  const { evaluation, form } = bundle;
  const pageContentRef = useRef<HTMLDivElement>(null);

  const { navigateToViewEvaluation, navigateToEvaluationResults } =
    useEvaluationNavigation();

  const { isLocked, lockReason } = useEvaluationLock();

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
  const { validationErrors, validationErrorMap, hasValidationErrors } =
    useResponseFormValidation();
  const formClear = useResponseFormCleaning();
  const autoSave = useAutoSave();

  const {
    isSubmitting,
    isSubmitSuccess,
    requiresJustification,
    scoreResult,
    checkScoring,
    submitWithoutJustification,
    submitWithJustification,
    cancelSubmitJustification,
    resetFormSuccess: baseResetFormSuccess,
    handleStartFormSubmission,
  } = useSubmitWithScoring();

  const submitConfirmation = useSubmitConfirmation();

  const {
    sectionNavigation,
    questionNavigation,
    reset: resetNavigation,
  } = useResponseAppFormNavigation({
    sections: shuffledSections,
    mode: form.settings?.experience.oneQuestionPerPage
      ? "pagination"
      : "section",
    formEndInfo,
  });

  const resetFormSuccess = () => {
    baseResetFormSuccess();
    resetNavigation();
  };

  const themeColorHex = getThemeColor(form.theme?.color ?? "blue");

  const handleConfirmSubmit = async () => {
    submitConfirmation.closeConfirmation();
    const needsJustification = await checkScoring();
    if (!needsJustification) {
      await submitWithoutJustification();
    }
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
        <EvaluationAutoSaveBadge />

        {isLocked && lockReason && (
          <div className={styles.lockBanner}>
            <InfoMessage
              variant="warning"
              title="Avaliação bloqueada"
              description={lockReason}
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
          readOnly={isLocked}
          showProgressBar={formProgressBar.isEnabled}
          questionNumbering={questionNumberingConfig}
          questionNavigation={finalQuestionNavigation}
          sectionNavigation={finalSectionNavigation}
          isSubmitSuccess={isSubmitSuccess}
          onResetSuccess={resetFormSuccess}
          onExitForm={() => navigateToViewEvaluation(evaluation.id)}
          scoringEnabled={scoringEnabled}
          showWeightsToEvaluator={showWeightsToEvaluator}
          getQuestionScore={getQuestionScore}
          scoringData={scoringData}
          onScoringChange={updateScoringData}
          showValidation={hasValidationErrors}
          validationErrors={validationErrors}
          validationErrorMap={validationErrorMap}
          onSeeResultsClick={() => navigateToEvaluationResults(evaluation.id)}
          scoreResult={scoreResult}
        />
      </div>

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
          onSave={() => autoSave.forceSave()}
          onFinalize={handleStartFormSubmission}
          isSaving={autoSave.status === "saving"}
          isSubmitting={isSubmitting}
        />
      )}

      <ConfirmationFloatingPanel
        isOpen={submitConfirmation.isModalOpen}
        onClose={submitConfirmation.closeConfirmation}
        onConfirm={handleConfirmSubmit}
        isLoading={false}
        title="Finalizar avaliação"
        description="Depois de finalizada, a avaliação não poderá mais ser editada."
        confirmText="Finalizar"
        cancelText="Cancelar"
        icon={GrSend}
      />

      <JustificationFloatingPanel
        isOpen={requiresJustification}
        onClose={cancelSubmitJustification}
        onSubmit={submitWithJustification}
        isLoading={isSubmitting}
        scoreResult={scoreResult}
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
