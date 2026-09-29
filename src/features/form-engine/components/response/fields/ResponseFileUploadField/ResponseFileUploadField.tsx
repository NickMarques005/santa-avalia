import React from "react";
import { ResponseFileUploadFieldProps } from "./types";
import FileUploadZone from "@/shared/components/controls/file-upload/FileUploadZone";

const ResponseFileUploadField: React.FC<ResponseFileUploadFieldProps> = ({
  questionId,
  config,
  value,
  onChange,
  readOnly = false,
  className,
  themeColor = "blue",
}) => {
  const fileConfig = config.fileConfig || {
    maxFiles: 1,
    allowedTypes: ["*/*"],
    maxSizeMB: 5,
  };

  return (
    <FileUploadZone
      id={questionId}
      name={questionId}
      maxFiles={fileConfig.maxFiles}
      maxSizeMB={fileConfig.maxSizeMB}
      allowedTypes={fileConfig.allowedTypes}
      initialFiles={value as FileList | null}
      onFilesChange={onChange}
      disabled={readOnly}
      className={className}
      themeColor={themeColor}
      showGrid={true}
      gridColumns={6}
      uploadText="Clique para fazer upload"
      emptyText="Nenhum arquivo"
      dragText="Solte os arquivos aqui"
    />
  );
};

export default ResponseFileUploadField;
