import React from "react";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { NumberBuilderFieldProps } from "./types";
import BuilderEditableNumber from "../_editable-fields/BuilderEditableNumber";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const NumberBuilderField: React.FC<NumberBuilderFieldProps> = ({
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

  const handleMinChange = (min: number | undefined) => {
    updateQuestion(sectionId, fieldConfig.id, { min });
  };

  const handleMaxChange = (max: number | undefined) => {
    updateQuestion(sectionId, fieldConfig.id, { max });
  };

  const handleStepChange = (step: number | undefined) => {
    updateQuestion(sectionId, fieldConfig.id, { step });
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
      <BuilderEditableNumber
        placeholder={fieldConfig.placeholder || "Digite um número"}
        min={fieldConfig.min}
        max={fieldConfig.max}
        step={fieldConfig.step}
        onPlaceholderChange={handlePlaceholderChange}
        onMinChange={handleMinChange}
        onMaxChange={handleMaxChange}
        onStepChange={handleStepChange}
        disabled={false}
        themeColor={themeColor}
      />
    </BuilderQuestionFieldWrapper>
  );
};

export default NumberBuilderField;
