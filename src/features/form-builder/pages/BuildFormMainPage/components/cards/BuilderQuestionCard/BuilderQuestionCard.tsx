import React, { useCallback } from "react";
import { LuGitBranch } from "react-icons/lu";
import styles from "./BuilderQuestionCard.module.scss";
import ConditionalLogicFeature from "../../logic/ConditionalLogicFeature";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import { BuilderQuestionCardProps } from "./types";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import { FormQuestionFeature } from "@/features/form/types/form-feature.types";
import BuilderContentItemBaseCard from "../BuilderContentItemBaseCard";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";
import { useFormGlobalSettings } from "@/app/contexts/global/app/form/FormGlobalSettingsContext";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";

const BuilderQuestionCard: React.FC<BuilderQuestionCardProps> = ({
  id,
  sectionId,
  questionId,
  questionType,
  isSelected,
  isEditSelected = false,
  isRequired = false,
  children,
  onSelect,
  onEditSelect,
  onClearSelection,
  themeColor = "blue",
  className,
  isDragOverlayComponent = false,
  ...dataAttributes
}) => {
  // Store
  const question = useFormBuilderStore((s) => {
    const section = s.sections.sections.find((sec) => sec.id === sectionId);
    const content = section?.content.find((c) => c.id === questionId);
    return content && isFormQuestion(content) ? content : null;
  });

  const { toggleQuestionRequired, duplicateQuestion, removeQuestion } =
    useBuilderFormActions();

  const { settings: globalSettings } = useFormGlobalSettings();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const {
    getAvailableQuestionFeatures,
    toggleQuestionFeature,
    getActiveQuestionFeatures,
  } = useFormContentFeature();

  const activeFeatures = getActiveQuestionFeatures(questionId);
  const availableFeatures = getAvailableQuestionFeatures(questionType);
  const hasLogic = activeFeatures.includes("conditionalLogic");

  // Handlers
  const handleToggleRequired = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      toggleQuestionRequired(sectionId, questionId);
    },
    [sectionId, questionId, toggleQuestionRequired],
  );

  const handleDuplicate = useCallback(() => {
    duplicateQuestion(sectionId, questionId);
  }, [sectionId, questionId, duplicateQuestion]);

  const handleDelete = useCallback(() => {
    if (globalSettings?.confirmBeforeDeleteQuestion) {
      confirmAndRun(() => removeQuestion(sectionId, questionId), {
        title: "Excluir pergunta?",
        description: "Essa ação não pode ser desfeita.",
        danger: true,
        confirmText: "Excluir",
      });
      return;
    }
    removeQuestion(sectionId, questionId);
  }, [sectionId, questionId, removeQuestion, globalSettings, confirmAndRun]);

  const handleToggleFeature = useCallback(
    (feature: FormQuestionFeature) => {
      toggleQuestionFeature(questionId, feature, questionType);
    },
    [questionId, questionType, toggleQuestionFeature],
  );

  if (!question) return null;

  return (
    <>
      <BuilderContentItemBaseCard<FormQuestionFeature>
        id={id}
        itemId={questionId}
        sectionId={sectionId}
        itemType="question"
        questionType={questionType}
        isSelected={isSelected}
        isEditSelected={isEditSelected}
        onSelect={onSelect}
        onEditSelect={onEditSelect}
        onClearSelection={onClearSelection}
        onDuplicate={handleDuplicate}
        onDelete={handleDelete}
        availableFeatures={availableFeatures}
        activeFeatures={activeFeatures}
        onToggleFeature={handleToggleFeature}
        showRequiredButton={true}
        isRequired={isRequired}
        onToggleRequired={handleToggleRequired}
        themeColor={themeColor}
        className={className}
        isDragOverlayComponent={isDragOverlayComponent}
        {...dataAttributes}
      >
        {children}
        {hasLogic && !isSelected && (
          <div className={styles.logicBadge}>
            <LuGitBranch size={13} />
            Lógica condicional
          </div>
        )}
        {hasLogic && isSelected && !isDragOverlayComponent && (
          <ConditionalLogicFeature
            sectionId={sectionId}
            questionId={questionId}
            themeColor={themeColor}
          />
        )}
      </BuilderContentItemBaseCard>
      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default BuilderQuestionCard;
