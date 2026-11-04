import React from "react";
import { QuestionValidationSlot } from "../_features/AnswerValidationFeature";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { DateBuilderFieldProps } from "./types";
import BuilderEditableDate from "../_editable-fields/BuilderEditableDate";

const DateBuilderField: React.FC<DateBuilderFieldProps> = ({
  sectionId,
  fieldConfig,
  isRequired = false,
  isSelected = false,
  preview = false,
  className,
  themeColor,
}) => {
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
      <BuilderEditableDate
        questionId={fieldConfig.id}
        disabled={preview}
        theme={themeColor}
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

export default DateBuilderField;
