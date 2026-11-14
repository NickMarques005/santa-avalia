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
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { GeneralCommentField } from "@/features/evaluations/components/_shared/GeneralCommentField";
import JustificationFloatingPanel from "@/features/form-builder/components/PreviewPanelsGroup/panels/JustificationFloatingPanel";
import { GrSend } from "react-icons/gr";
import { LuArrowLeft, LuChartColumn, LuTrash2, LuUndo2, LuUserX } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useSelfNoShow } from "@/features/evaluations/hooks/useSelfNoShow";
import { buildEventEvaluationsPath } from "@/features/evaluations/helpers/eventEvaluationsPath.helper";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import PresentationRevisionBanner from "@/features/presentations/components/PresentationRevisionBanner/PresentationRevisionBanner";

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

  const { isLocked, lockReason, lockTitle, canRevise } = useEvaluationLock();
  // Apresentação com "revisar após enviar": a enviada não mostra o aviso de bloqueio, e sim o banner de revisão.
  const revisionEnabled = !!presentation && !!bundle.revision?.enabled;
  const selfNoShow = useSelfNoShow(bundle);
  // Antes de começar a responder é a hora de perceber a ausência do grupo: o aviso fica no topo. Depois, a opção
  // continua no menu do header (EvaluationManageMenu).
  const showNoShowPrompt =
    selfNoShow.canMark && (evaluation.status === "available" || evaluation.status === "overdue");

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
  const progress = useMemo(
    () => countQuestionProgress(shuffledSections, responses),
    [shuffledSections, responses],
  );

  const {
    isSubmitting,
    isSubmitSuccess,
    requiresJustification,
    scoreResult,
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
    gradeMode === "manual" ? parseManualFinalGrade(manualFinalGrade, maxScore) : null;
  const manualFinalGradeData = parsedFinalGrade?.ok
    ? { value: parsedFinalGrade.value, max: maxScore }
    : undefined;

  const submitConfirmation = useSubmitConfirmation();

  const { sectionNavigation, questionNavigation } = useResponseAppFormNavigation({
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
        {!isSubmitSuccess && <PresentationRevisionBanner className={styles.lockBanner} />}
        {isLocked && lockReason && !isSubmitSuccess && !canRevise && (
          <div className={styles.lockBanner}>
            <InfoMessage dismissible={false}
              variant="warning"
              title={lockTitle ?? "Avaliação bloqueada"}
              description={lockReason}
              compact
            />
            {selfNoShow.canUndo && (
              <Button
                variant="outline"
                scheme="neutral"
                size="sm"
                leftIcon={LuUndo2}
                loading={selfNoShow.isPending}
                onClick={() => void selfNoShow.undoNoShow()}
              >
                O grupo chegou? Voltar a avaliar
              </Button>
            )}
            {evaluation.status === "completed" && !presentation && (
              <ButtonLink
                to={CompleteEvaluationsPaths.EVALUATION_RESULTS.replace(
                  ":evaluationId",
                  encodeURIComponent(evaluation.id),
                )}
                variant="outline"
                scheme="neutral"
                size={"sm"}
                leftIcon={LuChartColumn}
              >
                Ver resultados
              </ButtonLink>
            )}
          </div>
        )}
        {showNoShowPrompt && !isSubmitSuccess && (
          <div className={styles.lockBanner}>
            <InfoMessage
              variant="default"
              title="O grupo não compareceu?"
              description="Se o grupo do projeto não veio apresentar, marque aqui: sua avaliação é encerrada e a organização é avisada. Dá para desfazer até o fim da sessão."
              compact
            />
            <Button
              variant="outline"
              scheme="danger"
              size="sm"
              leftIcon={LuUserX}
              disabled={selfNoShow.isPending}
              onClick={() => void selfNoShow.markNoShow()}
            >
              Marcar não compareceu
            </Button>
          </div>
        )}
        {/* Reaberta pela organização: as respostas ficaram; a nota só volta a contar depois do novo envio. */}
        {!isLocked && evaluation.reopenedAt && evaluation.status === "in_progress" && !isSubmitSuccess && (
          <div className={styles.lockBanner}>
            <InfoMessage dismissible={false}
              variant="default"
              title="Avaliação reaberta pela organização"
              description={`Suas respostas foram mantidas — revise e envie de novo para a nota voltar a contar.${
                evaluation.reopenReason ? ` Motivo: ${evaluation.reopenReason}` : ""
              }`}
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
          exitFormLabel={presentation ? "Voltar à apresentação" : "Voltar às avaliações"}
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
          onSeeResultsClick={presentation ? undefined : () => navigateToEvaluationResults(evaluation.id)}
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
