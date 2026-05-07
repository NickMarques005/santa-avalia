import React from "react";
import clsx from "clsx";
import styles from "./BuilderEditableFileUpload.module.scss";
import { BuilderEditableFileUploadProps } from "./types";
import BuilderConfigDropdown from "../BuilderConfigDropdown";
import MiniPreviewContainer from "../MiniPreviewContainer";
import {
  LuCheck,
  LuFileType,
  LuUpload,
  LuFileText,
  LuImage,
  LuTable,
  LuFiles,
  LuHardDrive,
} from "react-icons/lu";

const BuilderEditableFileUpload: React.FC<BuilderEditableFileUploadProps> = ({
  fileConfig,
  onFileConfigChange,
  disabled = false,
  className,
  themeColor = "blue",
}) => {
  const fileTypeOptions = [
    {
      value: "image/*",
      label: "Imagens",
      icon: LuImage,
    },
    {
      value: "application/pdf",
      label: "PDF",
      icon: LuFileText,
    },
    {
      value: "application/msword",
      label: "Word",
      icon: LuFileText,
    },
    {
      value: "application/vnd.ms-excel",
      label: "Excel",
      icon: LuTable,
    },
  ];

  const maxFilesOptions = Array.from(
    {
      length: 10,
    },
    (_, i) => ({
      value: String(i + 1),
      label: `${i + 1} arquivo${i > 0 ? "s" : ""}`,
    }),
  );

  const sizeOptions = [
    {
      value: "1",
      label: "1 MB",
    },
    {
      value: "2",
      label: "2 MB",
    },
    {
      value: "5",
      label: "5 MB",
    },
    {
      value: "10",
      label: "10 MB",
    },
    {
      value: "25",
      label: "25 MB",
    },
    {
      value: "50",
      label: "50 MB",
    },
    {
      value: "100",
      label: "100 MB",
    },
  ];

  const toggleFileType = (mimeType: string) => {
    const currentTypes = fileConfig.allowedTypes || [];
    const newTypes = currentTypes.includes(mimeType)
      ? currentTypes.filter((t) => t !== mimeType)
      : [...currentTypes, mimeType];
    onFileConfigChange?.({
      ...fileConfig,
      allowedTypes: newTypes,
    });
  };

  const FileUploadPreviewContent = () => (
    <div className={styles.uploadZone}>
      <LuUpload size={32} color="#666" />
      <span className={styles.uploadText}>
        Clique para fazer upload ou arraste arquivos aqui
      </span>
      <span className={styles.uploadHint}>
        Máximo {fileConfig.maxFiles} arquivo(s), até {fileConfig.maxSizeMB}MB
        cada
      </span>
      {fileConfig.allowedTypes && fileConfig.allowedTypes.length > 0 && (
        <span className={styles.uploadTypes}>
          Tipos permitidos:{" "}
          {fileConfig.allowedTypes
            .map((t) => {
              const option = fileTypeOptions.find((o) => o.value === t);
              return option?.label || t;
            })
            .join(", ")}
        </span>
      )}
    </div>
  );

  if (disabled) {
    return (
      <div className={clsx(styles.fileUploadPreview, className)}>
        <FileUploadPreviewContent />
      </div>
    );
  }

  return (
    <div className={clsx(styles.fileUploadBuilder, className)}>
      <div className={styles.basicConfig}>
        <BuilderConfigDropdown
          label="Máximo de arquivos:"
          labelIcon={LuFiles}
          options={maxFilesOptions}
          value={String(fileConfig.maxFiles)}
          onChange={(value) =>
            onFileConfigChange?.({
              ...fileConfig,
              maxFiles: Number(value),
            })
          }
          themeColor={themeColor}
        />

        <BuilderConfigDropdown
          label="Tamanho máximo:"
          labelIcon={LuHardDrive}
          options={sizeOptions}
          value={String(fileConfig.maxSizeMB)}
          onChange={(value) =>
            onFileConfigChange?.({
              ...fileConfig,
              maxSizeMB: Number(value),
            })
          }
          themeColor={themeColor}
        />
      </div>

      <div className={styles.fileTypesSection}>
        <div className={styles.sectionHeader}>
          <LuFileType size={16} color={"currentColor"} />
          <span>Tipos de arquivo permitidos:</span>
        </div>
        <div className={styles.fileTypeGrid}>
          {fileTypeOptions.map((option) => {
            const isSelected = fileConfig.allowedTypes?.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                className={clsx(
                  styles.fileTypeOption,
                  "theme-file-type-btn",
                  isSelected && "active",
                )}
                onClick={() => toggleFileType(option.value)}
              >
                {option.icon && (
                  <option.icon size={20} color={"currentColor"} />
                )}
                <span>{option.label}</span>
                <div className={styles.checkIconContainer}>
                  {isSelected && (
                    <LuCheck
                      size={16}
                      className="checkIcon"
                      color={"currentColor"}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <MiniPreviewContainer>
        <FileUploadPreviewContent />
      </MiniPreviewContainer>
    </div>
  );
};

export default BuilderEditableFileUpload;
