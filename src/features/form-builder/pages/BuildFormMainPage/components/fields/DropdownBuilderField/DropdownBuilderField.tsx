import React from "react";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { DropdownBuilderFieldProps } from "./types";
import BuilderEditableDropdown from "../_editable-fields/BuilderEditableDropdown";
import {
  ChoiceOptionItem,
  QuestionOptionsConfig,
} from "@/features/form/types/form-question-config.types";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const DropdownBuilderField: React.FC<DropdownBuilderFieldProps> = ({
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

  const handlePlaceholderChange = (newPlaceholder: string) => {
    updateQuestion(sectionId, fieldConfig.id, { placeholder: newPlaceholder });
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
      <BuilderEditableDropdown
        options={fieldConfig.options ?? []}
        placeholder={fieldConfig.placeholder || "Selecione uma opção"}
        onOptionsChange={handleOptionsChange}
        optionsConfig={fieldConfig.optionsConfig}
        onOptionsConfigChange={handleOptionsConfigChange}
        onPlaceholderChange={handlePlaceholderChange}
        disabled={false}
        themeColor={themeColor}
        questionId={fieldConfig.id}
        isSelected={isSelected}
      />
    </BuilderQuestionFieldWrapper>
  );
};

export default DropdownBuilderField;
