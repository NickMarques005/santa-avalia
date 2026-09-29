import React from "react";
import clsx from "clsx";
import styles from "./FileUploadZone.module.scss";
import { FileUploadZoneProps } from "./types";
import { useFileUpload } from "@/shared/hooks/file/useFileUpload";
import { formatFileSize, getFileIcon } from "@/shared/utils/file/fileValidation";
import { LuUpload, LuX } from "react-icons/lu";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";

const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  id,
  name,
  disabled = false,
  className,
  showGrid = true,
  gridColumns = 6,
  uploadText = "Clique ou arraste arquivos aqui",
  uploadHint,
  dragText = "Solte os arquivos aqui",
  emptyText = "Nenhum arquivo",
  themeColor = "blue",
  ...uploadOptions
}) => {
  const themeColorHex = getThemeColor(themeColor);
  const {
    previews,
    isDragging,
    remainingSlots,
    canAddMore,
    inputRef,
    openFilePicker,
    removeFile,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleFileInputChange,
  } = useFileUpload(uploadOptions);

  const maxFiles = uploadOptions.maxFiles ?? 10;
  const maxSizeMB = uploadOptions.maxSizeMB ?? 5;
  const finalUploadHint = uploadHint ?? `Máximo ${maxFiles} arquivo(s), até ${maxSizeMB}MB cada`;
  const isDisabled = disabled || !canAddMore;

  return (
    <div
      className={clsx(styles.container, className)}
      style={{ "--theme-color": themeColorHex } as React.CSSProperties}
    >
      {/* Upload Zone */}
      <div
        className={clsx(
          styles.uploadZone,
          isDragging && styles.dragging,
          disabled && styles.disabled,
          !canAddMore && styles.maxReached,
          previews.length > 0 && styles.hasFiles
        )}
        onClick={isDisabled ? undefined : openFilePicker}
        onDragEnter={isDisabled ? undefined : handleDragEnter}
        onDragLeave={isDisabled ? undefined : handleDragLeave}
        onDragOver={isDisabled ? undefined : handleDragOver}
        onDrop={isDisabled ? undefined : handleDrop}
      >
        <LuUpload
          size={32}
          color={isDragging || previews.length > 0 ? themeColorHex : "#9aa0a6"}
        />

        <span className={styles.uploadText}>
          {isDragging
            ? dragText
            : previews.length > 0
            ? `${previews.length} de ${maxFiles} arquivo(s) selecionado(s)`
            : disabled
            ? emptyText
            : uploadText}
        </span>

        <span className={styles.uploadHint}>
          {canAddMore
            ? `Você pode adicionar mais ${remainingSlots} arquivo(s) - ${finalUploadHint}`
            : `Limite máximo de ${maxFiles} arquivo(s) atingido`}
        </span>
      </div>

      {/* Hidden Input */}
      <input
        ref={inputRef}
        type="file"
        id={id}
        name={name}
        onChange={handleFileInputChange}
        disabled={isDisabled}
        multiple={remainingSlots > 1}
        accept={uploadOptions.allowedTypes?.join(",")}
        className={styles.hiddenInput}
      />

      {/* Preview Grid */}
      {showGrid && previews.length > 0 && (
        <div
          className={styles.previewGrid}
          style={{ gridTemplateColumns: `repeat(${gridColumns}, 1fr)` }}
        >
          {previews.map((preview, index) => {
            // getFileIcon agora retorna IconType
            const FileIcon = getFileIcon(preview.file);

            return (
              <div key={index} className={styles.previewItem}>
                {preview.isImage ? (
                  <img
                    src={preview.preview}
                    alt={preview.file.name}
                    className={styles.previewImage}
                  />
                ) : (
                  <div className={styles.previewFile}>
                    <FileIcon size={24} color="#6b7280" />
                    <span className={styles.fileName}>
                      {preview.file.name.length > 15
                        ? `${preview.file.name.substring(0, 15)}...`
                        : preview.file.name}
                    </span>
                  </div>
                )}

                <div className={styles.fileInfo}>
                  <span className={styles.fileSize}>
                    {formatFileSize(preview.file.size)}
                  </span>
                </div>

                {!disabled && (
                  <div className={styles.removeButtonWrapper}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                      className={styles.removeButton}
                      aria-label="Remover arquivo"
                    >
                      <LuX size={14} color="currentColor" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FileUploadZone;