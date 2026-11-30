import React from "react";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { RatingBuilderFieldProps } from "./types";
import type { ScaleConfig } from "@/features/form/types/form-question-config.types";
import BuilderEditableRating from "../_editable-fields/BuilderEditableRating";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const RatingBuilderField: React.FC<RatingBuilderFieldProps> = ({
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
      <BuilderEditableRating
        scale={fieldConfig.scale ?? { max: 5, icon: "star" }}
        onScaleChange={handleScaleChange}
        disabled={false}
        themeColor={themeColor}
      />
    </BuilderQuestionFieldWrapper>
  );
};

export default RatingBuilderField;
