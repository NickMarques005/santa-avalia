import React from "react";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { SignatureBuilderFieldProps } from "./types";
import BuilderEditableSignature from "../_editable-fields/BuilderEditableSignature";

const SignatureBuilderField: React.FC<SignatureBuilderFieldProps> = ({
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
      <BuilderEditableSignature disabled={preview} themeColor={themeColor} />
    </BuilderQuestionFieldWrapper>
  );
};

export default SignatureBuilderField;
