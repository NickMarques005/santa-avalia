import React from "react";
import { QuestionValidationSlot } from "../_features/AnswerValidationFeature";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { CheckboxesBuilderFieldProps } from "./types";
import BuilderEditableOptions from "../_editable-fields/BuilderEditableOptions";
import {
  ChoiceOptionItem,
  QuestionOptionsConfig,
} from "@/features/form/types/form-question-config.types";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const CheckboxesBuilderField: React.FC<CheckboxesBuilderFieldProps> = ({
  sectionId,
  fieldConfig,
  isRequired = false,
  isSelected = false,
  preview = false,
  className,
  themeColor,
}) => {
  const { updateQuestion } = useBuilderFormActions();

  const handleOptionsConfigChange = (optionsConfig: QuestionOptionsConfig) => {
    updateQuestion(sectionId, fieldConfig.id, { optionsConfig });
  };

  const handleOptionsChange = (newOptions: ChoiceOptionItem[]) => {
    updateQuestion(sectionId, fieldConfig.id, { options: newOptions });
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
      <BuilderEditableOptions
        options={fieldConfig.options ?? []}
        onOptionsChange={handleOptionsChange}
        optionsConfig={fieldConfig.optionsConfig}
        onOptionsConfigChange={handleOptionsConfigChange}
        type="checkbox"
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

export default CheckboxesBuilderField;
