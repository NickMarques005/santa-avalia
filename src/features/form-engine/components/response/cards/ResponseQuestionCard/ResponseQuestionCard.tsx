import React, { useMemo } from "react";
import clsx from "clsx";
import { AnimatePresence } from "framer-motion";
import styles from "./ResponseQuestionCard.module.scss";
import { ResponseQuestionCardProps } from "./types";
import { getRequiredIcon } from "@/features/form-builder/helpers/question/requiredQuestionHelpers";
import { FormFieldResponseRegistry } from "../../fields/FormFieldResponseRegistry";
import { formQuestionToBuilderConfig } from "@/features/form-builder/types/builder-config.types";
import ResponseRubricSelectorCard from "../ResponseRubricSelectorCard";
import ResponseQuestionWeightCard from "../ResponseQuestionWeightCard";
import { RubricResponseData } from "@/features/form/types/form-scoring-response.types";
import ResponseValidationInlineContainer from "../../validation/ResponseValidationInlineContainer";

const ResponseQuestionCard: React.FC<ResponseQuestionCardProps> = ({
  sectionId,
  question,
  questionNumber,
  value,
  onChange,
  scoringData,
  onScoringChange,
  readOnly = false,
  showValidation = false,
  validationError,
  themeColor = "blue",
  className,
  scoringEnabled = false,
  showWeightsToEvaluator = false,
  questionScore = null,
}) => {
  const fieldConfig = formQuestionToBuilderConfig(question);
  const FieldComponent = FormFieldResponseRegistry[question.questionType];
  const hasError = showValidation && !!validationError;

  const showRubricSelector = useMemo(
    () =>
      scoringEnabled &&
      questionScore?.scoringType === "manual" &&
      question.rubric?.enabled,
    [scoringEnabled, questionScore, question.rubric],
  );

  const showWeightCard = useMemo(
    () => scoringEnabled && showWeightsToEvaluator && questionScore,
    [scoringEnabled, showWeightsToEvaluator, questionScore],
  );

  const handleRubricChange = (rubricData: RubricResponseData | null) => {
    if (!onScoringChange) return;
    if (rubricData === null) {
      onScoringChange(null);
    } else {
      onScoringChange({
        questionId: question.id,
        rubric: {
          selectedLevelId: rubricData.selectedLevelId,
          levelLabel: rubricData.levelLabel,
          points: rubricData.points,
          justification: rubricData.justification,
        },
      });
    }
  };

  // getRequiredIcon retorna IconType
  const RequiredIcon = question.isRequired
    ? getRequiredIcon(question.questionType)
    : null;

  if (!FieldComponent) {
    return (
      <div
        className={clsx(styles.questionCard, styles.unknownField, className)}
      >
        <p className={styles.errorText}>
          Tipo de questão não suportado: {question.questionType}
        </p>
      </div>
    );
  }

  return (
    <div
      data-question-id={question.id}
      className={clsx(
        styles.questionCard,
        "theme-card-border",
        hasError && styles.hasError,
        className,
      )}
    >
      <div
        className={clsx(
          styles.borderAccent,
          hasError ? styles.borderAccentError : "theme-border-accent",
        )}
      />

      <div className={styles.content}>
        {/* Header */}
        <div className={styles.header}>
          {questionNumber !== null && (
            <span className={clsx(styles.questionNumber, "theme-text-muted")}>
              {questionNumber}.
            </span>
          )}
          <div className={styles.titleRow}>
            <h3 className={styles.questionTitle}>
              {question.question || "Pergunta sem título"}
            </h3>
            {question.description && (
              <p className={styles.description}>{question.description}</p>
            )}
          </div>
          {RequiredIcon && (
            <RequiredIcon
              size={20}
              color="currentColor"
              className={clsx(
                styles.requiredBadge,
                hasError ? styles.requiredBadgeError : "theme-badge-outline",
              )}
            />
          )}
        </div>

        {/* Imagem inline */}
        {question.hasInlineImage && question.inlineImage?.url && (
          <div
            className={clsx(
              styles.inlineImageWrapper,
              styles[`align-${question.inlineImage.alignment || "start"}`],
            )}
          >
            <img
              src={question.inlineImage.url}
              alt={question.inlineImage.alt || "Imagem da questão"}
              className={styles.inlineImage}
              style={{
                maxWidth: question.inlineImage.width
                  ? `${question.inlineImage.width}px`
                  : "100%",
              }}
            />
            {question.inlineImage.caption && (
              <p className={styles.imageCaption}>
                {question.inlineImage.caption}
              </p>
            )}
          </div>
        )}

        {/* Campo de resposta */}
        <div className={styles.fieldWrapper}>
          <FieldComponent
            questionId={question.id}
            sectionId={sectionId}
            config={fieldConfig}
            value={value}
            onChange={onChange}
            readOnly={readOnly}
            showValidation={showValidation}
            validationError={validationError}
            themeColor={themeColor}
          />
        </div>

        {/* Erro inline */}
        <AnimatePresence>
          {hasError && (
            <ResponseValidationInlineContainer error={validationError} />
          )}
        </AnimatePresence>

        {/* Rubric Selector */}
        {showRubricSelector && (
          <ResponseRubricSelectorCard
            question={question}
            value={scoringData?.rubric ?? null}
            onChange={handleRubricChange}
            readOnly={readOnly}
            themeColor={themeColor}
          />
        )}

        {/* Weight Card */}
        {showWeightCard && questionScore != null && (
          <ResponseQuestionWeightCard
            questionScore={questionScore}
            themeColor={themeColor}
            readOnly={readOnly}
          />
        )}
      </div>
    </div>
  );
};

export default ResponseQuestionCard;
