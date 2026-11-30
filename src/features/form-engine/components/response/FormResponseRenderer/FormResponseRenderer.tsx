import React, { useMemo } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./FormResponseRenderer.module.scss";
import { FormResponseRendererProps } from "./types";
import ResponseSectionCard from "../cards/ResponseSectionCard";
import ResponseTitleCard from "../cards/ResponseTitleCard";
import { FormContent } from "@/features/form/types/form-content.types";
import ResponseQuestionCard from "../cards/ResponseQuestionCard";
import ResponseImageCard from "../cards/ResponseImageCard";
import ResponseVideoCard from "../cards/ResponseVideoCard";
import ResponseFormNavigationRow from "../ResponseFormNavigationRow";
import ResponseTitleDescriptionCard from "../cards/ResponseTitleDescriptionCard";
import {
  QuestionNavigationConfig,
  QuestionNumberingConfig,
  SectionNavigationConfig,
} from "@/features/form/types/form.response.types";
import {
  containerStaggerVariants,
  pageTransitionVariants,
} from "../../../constants/response-renderer.animations";
import FormSubmitSuccess from "../FormSubmitSuccess/FormSubmitSuccess";
import ResponseValidationBanner from "../validation/ResponseValidationBanner";
import { QuestionScoreResult } from "@/features/form/types/form-scoring-response.types";
import { LuEye, LuRefreshCw } from "react-icons/lu";

const FormResponseRenderer: React.FC<FormResponseRendererProps> = ({
  header,
  sections,
  responses = {},
  onResponseChange,
  onSubmit,
  onClear,
  themeColor = "blue",
  readOnly = false,
  showValidation = false,
  validationErrors = [],
  validationErrorMap = {},
  onValidationErrorClick,
  className,
  questionNumbering,
  sectionNavigation,
  questionNavigation,
  showProgressBar = true,
  showSubmitButton = true,
  submitHint,
  pageContentRef,
  isSubmitSuccess = false,
  onResetSuccess,
  onExitForm,
  onViewResponse,
  successTitle = "Formulário enviado com sucesso!",
  successDescription = "Suas respostas foram registradas. Obrigado por participar!",
  exitFormLabel = "Sair do Formulário",
  exitFormIcon,
  scoringEnabled = false,
  showWeightsToEvaluator = false,
  getQuestionScore,
  scoringData,
  onScoringChange,
  onSeeResultsClick,
  scoreResult,
  manualFinalGrade,
}) => {
  const isQuestionPaginationMode = questionNavigation?.enabled ?? false;
  const isSectionPaginationMode = sectionNavigation?.enabled ?? false;

  /**
   * Flat map index: questionId -> QuestionScoreResult
   *
   * Técnica: flat map index — construção O(sections × questions),
   * lookup O(1) por Map.get().
   */
  const scoreResultIndex = useMemo<Map<string, QuestionScoreResult>>(() => {
    if (!readOnly || !scoreResult) return new Map();

    const index = new Map<string, QuestionScoreResult>();
    for (const section of scoreResult.sectionsScore) {
      for (const q of section.questionsScore) {
        index.set(q.questionId, q);
      }
    }
    return index;
  }, [readOnly, scoreResult]);

  /**
   * Resolve o score de uma questão de acordo com o modo:
   * - readOnly -> lê do scoreResultIndex (resultado do submit)
   * - edit     -> delega ao getQuestionScore (cálculo dinâmico)
   */
  const resolveQuestionScore = (
    questionId: string,
  ): QuestionScoreResult | null => {
    if (readOnly) {
      return scoreResultIndex.get(questionId) ?? null;
    }
    return scoringEnabled && getQuestionScore
      ? getQuestionScore(questionId)
      : null;
  };

  const renderContentItem = (
    sectionId: string,
    content: FormContent,
    numbering?: QuestionNumberingConfig,
  ) => {
    const contentKey = `${sectionId}-${content.id}`;

    switch (content.type) {
      case "question": {
        const questionNumber = numbering?.enabled
          ? numbering.getQuestionNumber(sectionId, content.id)
          : null;

        const questionScore = scoringEnabled
          ? resolveQuestionScore(content.id)
          : null;

        return (
          <ResponseQuestionCard
            key={contentKey}
            sectionId={sectionId}
            question={content}
            questionNumber={questionNumber}
            value={responses[content.id]}
            onChange={(value) => onResponseChange?.(content.id, value)}
            scoringData={scoringData?.[content.id]}
            onScoringChange={(data) => onScoringChange?.(content.id, data)}
            readOnly={readOnly}
            showValidation={showValidation}
            validationError={validationErrorMap[content.id]}
            themeColor={themeColor}
            scoringEnabled={scoringEnabled}
            showWeightsToEvaluator={showWeightsToEvaluator}
            questionScore={questionScore}
          />
        );
      }

      case "title-description":
        return (
          <ResponseTitleDescriptionCard
            key={contentKey}
            content={content}
            themeColor={themeColor}
          />
        );

      case "image":
        return (
          <ResponseImageCard
            key={contentKey}
            content={content}
            themeColor={themeColor}
          />
        );

      case "video":
        return (
          <ResponseVideoCard
            key={contentKey}
            content={content}
            themeColor={themeColor}
          />
        );

      default:
        console.warn(`Tipo de conteúdo não suportado: ${content}`);
        return null;
    }
  };

  const renderQuestionPaginationMode = (config: QuestionNavigationConfig) => {
    if (!config.currentQuestionPage) {
      return (
        <div className={styles.emptyPage}>
          <p>Nenhuma questão disponível</p>
        </div>
      );
    }

    const { sectionTitle, sectionDescription, content, sectionId } =
      config.currentQuestionPage;

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={`question-${config.currentQuestionIndex}`}
          className={styles.paginationWrapper}
          variants={pageTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <ResponseSectionCard
            title={sectionTitle}
            description={sectionDescription}
            sectionNumber={config.currentSectionIndex + 1}
            totalSections={config.totalSections}
            themeColor={themeColor}
          >
            <div className={styles.singleQuestionContent}>
              {renderContentItem(sectionId, content, questionNumbering)}
            </div>
          </ResponseSectionCard>

          <ResponseFormNavigationRow
            mode="pagination"
            currentPage={config.currentQuestionIndex + 1}
            totalPages={config.totalQuestions}
            progress={config.progress}
            canGoBack={config.canGoBack}
            canGoForward={config.canGoForward}
            isLastPage={config.isLastPage}
            onBack={config.onBack}
            onForward={config.onForward}
            onSubmit={onSubmit}
            onClear={onClear}
            themeColor={themeColor}
            showProgressBar={showProgressBar}
            showSubmitButton={showSubmitButton}
            submitHint={submitHint}
            questionInfo={{
              currentQuestion: config.currentQuestionIndex + 1,
              totalQuestions: config.totalQuestions,
              currentSectionName: sectionTitle,
            }}
          />
        </motion.div>
      </AnimatePresence>
    );
  };

  const renderSectionPaginationMode = (config: SectionNavigationConfig) => {
    if (!config.currentSection) {
      return (
        <div className={styles.emptyPage}>
          <p>Nenhuma seção disponível</p>
        </div>
      );
    }

    const section = config.currentSection;

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={`section-${config.currentSectionIndex}`}
          ref={pageContentRef}
          className={styles.sectionsWrapper}
          variants={pageTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <div className={styles.sectionBlock}>
            <ResponseSectionCard
              title={section.title}
              description={section.description}
              sectionNumber={config.currentSectionIndex + 1}
              totalSections={config.totalSections}
              themeColor={themeColor}
            >
              <motion.div
                className={styles.sectionContent}
                variants={containerStaggerVariants}
                initial="hidden"
                animate="visible"
              >
                {section.content.length === 0 ? (
                  <div className={styles.emptySection}>
                    <p className={styles.emptyText}>Seção vazia</p>
                  </div>
                ) : (
                  <div className={styles.contentItems}>
                    {section.content.map((contentItem) =>
                      renderContentItem(
                        section.id,
                        contentItem,
                        questionNumbering,
                      ),
                    )}
                  </div>
                )}
              </motion.div>
            </ResponseSectionCard>

            <ResponseFormNavigationRow
              mode="section"
              currentPage={config.currentSectionIndex + 1}
              totalPages={config.totalSections}
              progress={config.progress}
              canGoBack={config.canGoBack}
              canGoForward={config.canGoForward}
              isLastPage={config.isLastPage}
              onBack={config.onBack}
              onForward={config.onForward}
              onSubmit={onSubmit}
              onClear={onClear}
              themeColor={themeColor}
              showProgressBar={showProgressBar}
              showSubmitButton={showSubmitButton}
              submitHint={submitHint}
              sectionInfo={{
                currentSection: config.currentSectionIndex + 1,
                totalSections: config.totalSections,
              }}
            />
          </div>
        </motion.div>
      </AnimatePresence>
    );
  };

  const renderDefaultMode = () => {
    return (
      <motion.div
        className={styles.sectionsWrapper}
        ref={pageContentRef}
        variants={containerStaggerVariants}
        initial="hidden"
        animate="visible"
      >
        {sections.map((section, index) => (
          <div key={section.id} className={styles.sectionBlock}>
            <ResponseSectionCard
              title={section.title}
              description={section.description}
              sectionNumber={index + 1}
              totalSections={sections.length}
              themeColor={themeColor}
            >
              <motion.div
                className={styles.sectionContent}
                variants={containerStaggerVariants}
                initial="hidden"
                animate="visible"
              >
                {section.content.length === 0 ? (
                  <div className={styles.emptySection}>
                    <p className={styles.emptyText}>Seção vazia</p>
                  </div>
                ) : (
                  <div className={styles.contentItems}>
                    {section.content.map((contentItem) =>
                      renderContentItem(
                        section.id,
                        contentItem,
                        questionNumbering,
                      ),
                    )}
                  </div>
                )}
              </motion.div>
            </ResponseSectionCard>
          </div>
        ))}
      </motion.div>
    );
  };

  const renderContent = () => {
    if (isQuestionPaginationMode && questionNavigation) {
      return renderQuestionPaginationMode(questionNavigation);
    }
    if (isSectionPaginationMode && sectionNavigation) {
      return renderSectionPaginationMode(sectionNavigation);
    }
    return renderDefaultMode();
  };

  // Monta scoreData para FormSubmitSuccess: pontuação calculada (scoreResult) ou, sem ela, a nota final manual.
  const scoreData =
    scoringEnabled && scoreResult && scoreResult.totalMaxPoints > 0
      ? {
          earned: scoreResult.totalEarnedPoints,
          max: scoreResult.totalMaxPoints,
          color: "#e53e3e",
        }
      : manualFinalGrade
        ? { earned: manualFinalGrade.value, max: manualFinalGrade.max, color: "#e53e3e" }
        : undefined;

  return (
    <div
      className={clsx(
        styles.responseRenderer,
        `theme-${themeColor}`,
        className,
      )}
    >
      {isSubmitSuccess ? (
        <div className={styles.successWrapper}>
          <FormSubmitSuccess
            title={successTitle}
            description={successDescription}
            themeColor={themeColor}
            primaryButtonLabel={
              onResetSuccess ? "Refazer Formulário" : onViewResponse ? "Ver resposta" : undefined
            }
            onPrimaryButtonClick={onResetSuccess ?? onViewResponse}
            primaryButtonIcon={onResetSuccess ? LuRefreshCw : LuEye}
            secondaryButtonLabel={onExitForm ? exitFormLabel : undefined}
            onSecondaryButtonClick={onExitForm}
            secondaryButtonIcon={exitFormIcon}
            onSeeResultsClick={onSeeResultsClick}
            seeResults={!!onSeeResultsClick}
            scoreData={scoreData}
          />
        </div>
      ) : (
        <div className={styles.contentWrapper}>
          {header && (
            <ResponseTitleCard
              title={header.title}
              description={header.description}
              bannerUrl={header.bannerUrl}
              imageReferenceUrl={header.imageReferenceUrl}
              themeColor={themeColor}
            />
          )}

          <AnimatePresence>
            {validationErrors.length > 0 && (
              <ResponseValidationBanner
                errors={validationErrors}
                onErrorClick={onValidationErrorClick}
                className={styles.validationBanner}
              />
            )}
          </AnimatePresence>

          {renderContent()}
        </div>
      )}
    </div>
  );
};

export default FormResponseRenderer;
