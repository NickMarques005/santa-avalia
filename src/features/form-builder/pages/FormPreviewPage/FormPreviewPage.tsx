import React, { useRef } from "react";
import clsx from "clsx";
import styles from "./FormPreviewPage.module.scss";
import { useFormBuilderTheme } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import FormPreviewHeader from "./components/FormPreviewHeader";
import PreviewLogicTrail from "./components/PreviewLogicTrail";
import BuilderVideoPlaybackProvider from "@/features/form-builder/components/BuilderVideoPlaybackProvider";
import FormResponseRenderer from "@/features/form-engine/components/response/FormResponseRenderer";
import { useQuestionNumbering } from "@/app/contexts/local/response-form/QuestionNumberingContext";
import { useFormPreviewContext } from "../../components/FormPreviewStructure/usePreviewContext";
import { useFormProgressBar } from "@/app/contexts/local/response-form/FormProgressBarContext";
import { useResponseScoringCalculations } from "@/app/contexts/local/response-form/ResponseScoringCalculationsContext";
import useScrollToTop from "@/shared/hooks/ui/scroll/useScrollToTop";
import useFormBuilderNavigation from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import { useResponseFormCleaning } from "@/app/contexts/local/response-form/ResponseFormCleaningContext";
import { useResponseScoringData } from "@/app/contexts/local/response-form/ResponseScoringDataContext";
import { useSubmitWithScoring } from "@/app/contexts/local/response-form/SubmitWithScoringContext";
import { parseManualFinalGrade } from "@/shared/lib/scoring/gradeMode";
import { useResponseFormValidation } from "@/app/contexts/local/response-form/ResponseFormValidationContext";

const FormPreviewPage: React.FC = () => {
  const { theme } = useFormBuilderTheme();
  const { currentForm, isLoading } = useCurrentBuildForm();
  const { navigateToBuildFormRoot, navigateToFormPreviewResponse } =
    useFormBuilderNavigation();
  const previewContentRef = useRef<HTMLDivElement>(null);
  const sectionsWrapperRef = useRef<HTMLDivElement>(null);

  // Context do preview (respostas vem do Outlet)
  const {
    responses,
    updateResponse,
    isSubmitSuccess,
    resetFormSuccess,
    sectionNavigation,
    questionNavigation,
    shuffledSections,
  } = useFormPreviewContext();

  // Contexts de funcionalidades
  const questionNumbering = useQuestionNumbering();
  const formProgressBar = useFormProgressBar();
  const { handleStartFormSubmission, scoreResult, gradeMode, maxScore, manualFinalGrade } =
    useSubmitWithScoring();

  // Nota digitada no painel de conclusão (modo manual) — aparece na tela de sucesso.
  const parsedFinalGrade =
    gradeMode === "manual" ? parseManualFinalGrade(manualFinalGrade, maxScore) : null;
  const manualFinalGradeData = parsedFinalGrade?.ok
    ? { value: parsedFinalGrade.value, max: maxScore }
    : undefined;

  // Erros de validação — vivem no ResponseFormValidationProvider
  const { validationErrors, validationErrorMap, hasValidationErrors, focusValidationIssue } =
    useResponseFormValidation();

  // Context de limpeza do form
  const formClear = useResponseFormCleaning();

  // Context de scoring
  const {
    isEnabled: scoringEnabled,
    showWeightsToEvaluator,
    getQuestionScore,
  } = useResponseScoringCalculations();

  const { scoringData, updateScoringData } = useResponseScoringData();

  // Scroll to top quando mudar de página/seção
  useScrollToTop({
    dependencies: [
      questionNavigation?.currentQuestionIndex,
      sectionNavigation?.currentSectionIndex,
    ],
    elementRef: previewContentRef,
    targetTopRef: sectionsWrapperRef,
    behavior: "smooth",
    delay: 100,
  });

  const handleNavigateToResponses = () => {
    navigateToFormPreviewResponse(currentForm?.id ?? "");
  };

  // Estado de carregamento do formulário
  if (isLoading) {
    return (
      <FormBuilderLoaderBox
        size={120}
        loaderSize={50}
        message="Carregando preview"
        showMessage={true}
      />
    );
  }

  const header = currentForm?.header;
  const sections = shuffledSections;
  const hasContent =
    sections.length > 0 || header?.title || header?.description;

  // Numeração de questões
  const questionNumberingConfig = questionNumbering.isEnabled
    ? {
        enabled: true,
        getQuestionNumber: questionNumbering.getQuestionNumber,
      }
    : undefined;

  // Navegação por questões (quiz-style) ou por seções
  const finalQuestionNavigation = questionNavigation?.enabled
    ? questionNavigation
    : undefined;
  const finalSectionNavigation = sectionNavigation?.enabled
    ? sectionNavigation
    : undefined;

  return (
    <div
      className={clsx(styles.previewContainer, theme && `theme-${theme.color}`)}
    >
      <FormPreviewHeader />

      <div
        ref={previewContentRef}
        className={clsx(styles.previewContent, "theme-canvas-bg")}
      >
        <div className={styles.responseWrapper}>
          {!hasContent ? (
            <div className={styles.emptyState}>
              <EmptyStateFallback
                title="Formulário vazio"
                description="Adicione seções e perguntas para visualizar o preview"
                illustrationSrc={
                  images.state_images.illustrations.medium_no_results_found
                }
                illustrationAlt="Formulário vazio"
                size="medium"
              />
            </div>
          ) : (
            <BuilderVideoPlaybackProvider>
            <FormResponseRenderer
              pageContentRef={sectionsWrapperRef}
              header={header}
              sections={sections}
              responses={responses}
              onResponseChange={updateResponse}
              onSubmit={handleStartFormSubmission}
              onClear={formClear.openConfirmation}
              themeColor={theme?.color}
              readOnly={false}
              showProgressBar={formProgressBar.isEnabled}
              questionNumbering={questionNumberingConfig}
              questionNavigation={finalQuestionNavigation}
              sectionNavigation={finalSectionNavigation}
              isSubmitSuccess={isSubmitSuccess}
              onResetSuccess={resetFormSuccess}
              onExitForm={() =>
                currentForm?.id && navigateToBuildFormRoot(currentForm.id)
              }
              successTitle="Teste da prévia concluído"
              successDescription="Isto foi só uma simulação: nenhuma resposta foi registrada. Confira o resultado ou refaça o teste."
              exitFormLabel="Voltar ao editor"
              scoringEnabled={scoringEnabled}
              showWeightsToEvaluator={showWeightsToEvaluator}
              getQuestionScore={getQuestionScore}
              scoringData={scoringData}
              onScoringChange={updateScoringData}
              showValidation={hasValidationErrors}
              validationErrors={validationErrors}
              validationErrorMap={validationErrorMap}
              onValidationErrorClick={focusValidationIssue}
              onSeeResultsClick={handleNavigateToResponses}
              scoreResult={scoreResult}
              manualFinalGrade={manualFinalGradeData}
            />
            </BuilderVideoPlaybackProvider>
          )}
        </div>
      </div>

      {/* Fora do conteúdo rolável: fica parado no canto enquanto a prévia rola. */}
      {!isSubmitSuccess && (
        <PreviewLogicTrail sections={currentForm?.sections ?? []} responses={responses} />
      )}
    </div>
  );
};

export default FormPreviewPage;
