import React from "react";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { LinearScaleBuilderFieldProps } from "./types";
import type { ScaleConfig } from "@/features/form/types/form-question-config.types";
import BuilderEditableLinearScale from "../_editable-fields/BuilderEditableLinearScale";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const LinearScaleBuilderField: React.FC<LinearScaleBuilderFieldProps> = ({
  sectionId,
  fieldConfig,
  isRequired = false,
  isSelected = false,
  preview = false,
  className,
  themeColor,
}) => {
  const { updateQuestion } = useBuilderFormActions();

  const handleScaleChange = (newScale: ScaleConfig) => {
    updateQuestion(sectionId, fieldConfig.id, { scale: newScale });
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
      <BuilderEditableLinearScale
        scale={fieldConfig.scale ?? { min: 1, max: 5, step: 1 }}
        onScaleChange={handleScaleChange}
        disabled={false}
        themeColor={themeColor}
      />
    </BuilderQuestionFieldWrapper>
  );
};

export default LinearScaleBuilderField;
