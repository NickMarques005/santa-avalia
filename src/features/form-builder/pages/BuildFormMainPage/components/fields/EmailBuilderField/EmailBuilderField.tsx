import React from "react";
import { QuestionValidationSlot } from "../_features/AnswerValidationFeature";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { EmailBuilderFieldProps } from "./types";
import BuilderEditableEmail from "../_editable-fields/BuilderEditableEmail";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const EmailBuilderField: React.FC<EmailBuilderFieldProps> = ({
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
      <BuilderEditableEmail
        placeholder={fieldConfig.placeholder || "email@exemplo.com"}
        onPlaceholderChange={handlePlaceholderChange}
        disabled={false}
        themeColor={themeColor}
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

export default EmailBuilderField;
