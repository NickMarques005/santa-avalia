import React from "react";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { LongTextBuilderFieldProps } from "./types";
import BuilderEditableTextarea from "../_editable-fields/BuilderEditableTextArea";
import { TextValidationConfig } from "@/features/form/types/form-question-config.types";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const LongTextBuilderField: React.FC<LongTextBuilderFieldProps> = ({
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
      <BuilderEditableTextarea
        placeholder={fieldConfig.placeholder || "Resposta de texto longo"}
        onPlaceholderChange={handlePlaceholderChange}
        onValidationChange={handleValidationChange}
        validation={fieldConfig.validation as TextValidationConfig | undefined}
        isSelected={isSelected}
        disabled={false}
        themeColor={themeColor}
        questionId={fieldConfig.id}
      />
    </BuilderQuestionFieldWrapper>
  );
};

export default LongTextBuilderField;
