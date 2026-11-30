import React from "react";
import BuilderQuestionFieldWrapper from "../../cards/_pieces/BuilderQuestionFieldWrapper";
import { FileUploadBuilderFieldProps } from "./types";
import type { QuestionFileConfig } from "@/features/form/types/form-question-config.types";
import BuilderEditableFileUpload from "../_editable-fields/BuilderEditableFileUpload";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";

const FileUploadBuilderField: React.FC<FileUploadBuilderFieldProps> = ({
  sectionId,
  fieldConfig,
  isRequired = false,
  isSelected = false,
  preview = false,
  className,
  themeColor,
}) => {
  const { updateQuestion } = useBuilderFormActions();

  const handleFileConfigChange = (newConfig: QuestionFileConfig) => {
    updateQuestion(sectionId, fieldConfig.id, { fileConfig: newConfig });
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
      <BuilderEditableFileUpload
        fileConfig={
          fieldConfig.fileConfig ?? {
            maxFiles: 1,
            allowedTypes: ["image/*", "application/pdf"],
            maxSizeMB: 5,
          }
        }
        onFileConfigChange={handleFileConfigChange}
        disabled={false}
        themeColor={themeColor}
      />
    </BuilderQuestionFieldWrapper>
  );
};

export default FileUploadBuilderField;
