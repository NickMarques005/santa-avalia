import React from "react";
import { QuestionValidationSlot } from "../_features/AnswerValidationFeature";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { GridCheckboxBuilderFieldProps } from "./types";
import BuilderEditableGrid from "../_editable-fields/BuilderEditableOptionGrid";
import { QuestionGridConfig } from "@/features/form/types/form-question-config.types";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const GridCheckboxBuilderField: React.FC<GridCheckboxBuilderFieldProps> = ({
  sectionId,
  fieldConfig,
  isRequired = false,
  isSelected = false,
  preview = false,
  className,
  themeColor,
}) => {
  const { updateQuestion } = useBuilderFormActions();

  const handleGridChange = (newGrid: QuestionGridConfig) => {
    updateQuestion(sectionId, fieldConfig.id, { grid: newGrid });
  };

  return (
    <BuilderQuestionFieldWrapper
      sectionId={sectionId}
      config={fieldConfig}
      isRequired={isRequired}
      isSelected={isSelected}
      preview={preview}
      className={className}
      themeColor={themeColor}
    >
      <BuilderEditableGrid
        grid={
          fieldConfig.grid ?? {
            rows: ["Linha 1", "Linha 2"],
            cols: ["Coluna 1", "Coluna 2"],
          }
        }
        type="checkbox"
        onGridChange={handleGridChange}
        disabled={false}
        themeColor={themeColor}
        questionId={fieldConfig.id}
        isSelected={isSelected}
      />
      <QuestionValidationSlot
        sectionId={sectionId}
        fieldConfig={fieldConfig}
        isSelected={isSelected}
        themeColor={themeColor}
      />
    </BuilderQuestionFieldWrapper>
  );
};

export default GridCheckboxBuilderField;
