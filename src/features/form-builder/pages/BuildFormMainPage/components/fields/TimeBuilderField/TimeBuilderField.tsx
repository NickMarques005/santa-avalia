import React from "react";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { TimeBuilderFieldProps } from "./types";
import BuilderEditableTime from "../_editable-fields/BuilderEditableTime";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const TimeBuilderField: React.FC<TimeBuilderFieldProps> = ({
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
      <BuilderEditableTime
        placeholder={fieldConfig.placeholder || "HH:mm"}
        onPlaceholderChange={handlePlaceholderChange}
        disabled={false}
        theme={themeColor}
      />
    </BuilderQuestionFieldWrapper>
  );
};

export default TimeBuilderField;
