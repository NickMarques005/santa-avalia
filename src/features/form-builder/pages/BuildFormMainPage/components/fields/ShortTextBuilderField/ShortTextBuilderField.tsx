import React from "react";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { ShortTextBuilderFieldProps } from "./types";
import BuilderEditableInput from "../_editable-fields/BuilderEditableInput";
import { TextValidationConfig } from "@/features/form/types/form-question-config.types";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const ShortTextBuilderField: React.FC<ShortTextBuilderFieldProps> = ({
  sectionId,
  fieldConfig,
  isRequired = false,
  isSelected = false,
  preview = false,
  className,
  themeColor,
}) => {
  const { updateQuestion } = useBuilderFormActions();

  const handlePlaceholderChange = (newPlaceholder: string) => {
    updateQuestion(sectionId, fieldConfig.id, { placeholder: newPlaceholder });
  };

  const handleValidationChange = (validation: TextValidationConfig) => {
    updateQuestion(sectionId, fieldConfig.id, { validation });
  };

  return (
    <BuilderQuestionFieldWrapper
      sectionId={sectionId}
      config={fieldConfig}
      isRequired={isRequired}
      isSelected={isSelected}
      themeColor={themeColor}
      className={className}
      preview={preview}
    >
      <BuilderEditableInput
        placeholder={fieldConfig.placeholder || "Resposta de texto curto"}
        onPlaceholderChange={handlePlaceholderChange}
        onValidationChange={handleValidationChange}
        validation={fieldConfig.validation as TextValidationConfig | undefined}
        isSelected={isSelected}
        disabled={false}
        theme={themeColor}
        questionId={fieldConfig.id}
      />
    </BuilderQuestionFieldWrapper>
  );
};

export default ShortTextBuilderField;
