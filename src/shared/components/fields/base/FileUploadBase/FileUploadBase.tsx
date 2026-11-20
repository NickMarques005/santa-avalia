import React, { useRef } from "react";
import clsx from "clsx";
import styles from "./FileUploadBase.module.scss";
import { FileFieldProps } from "@/shared/types/components/base-fields.types";
import { requestToastService } from "@/resources/toast/requestToastService";

const FileUploadBase: React.FC<FileFieldProps> = ({
  id,
  question,
  isRequired = false,
  disabled = false,
  value = [],
  onChange,
  error,
  fileConfig,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const files = Array.isArray(value) ? value : [];
  const { maxFiles = 5, allowedTypes = [], maxSizeMB = 10 } = fileConfig || {};

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (maxFiles && files.length + selectedFiles.length > maxFiles) {
      requestToastService.error(`Você pode enviar no máximo ${maxFiles} arquivo(s)`);
      return;
    }

    const oversized = selectedFiles.filter((f) => f.size > maxSizeMB * 1024 * 1024);
    if (oversized.length > 0) {
      requestToastService.error(`Alguns arquivos excedem o tamanho máximo de ${maxSizeMB}MB`);
      return;
    }

    onChange?.([...files, ...selectedFiles]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    onChange?.(newFiles);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const inputDisabled = disabled || (maxFiles ? files.length >= maxFiles : false);


  return (
    <div className={clsx(styles.fieldWrapper, disabled && styles.disabled)}>
      {question && (
        <label htmlFor={id} className={styles.label}>
          <span className={styles.questionText}>{question}</span>
          {isRequired && <span className={styles.required} aria-hidden>*</span>}
        </label>
      )}

      <div className={styles.uploadContainer}>
        <input
          ref={fileInputRef}
          id={id}
          type="file"
          multiple={maxFiles > 1}
          accept={allowedTypes.join(",")}
          onChange={handleFileSelect}
          disabled={inputDisabled}
          className={styles.fileInput}
        />

        <label htmlFor={id} className={styles.uploadButton}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Selecionar arquivo(s)</span>
        </label>

        <div className={styles.uploadInfo}>
          <span>Máximo {maxFiles} arquivo(s), até {maxSizeMB}MB cada</span>
        </div>
      </div>

      {files.length > 0 && (
        <div className={styles.filesList}>
          {files.map((file: any, index: number) => (
            <div key={index} className={styles.fileItem}>
              <div className={styles.fileInfo}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="13 2 13 9 20 9" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span className={styles.fileName}>{file.name}</span>
                {typeof file.size === "number" && (
                  <span className={styles.fileSize}>{formatFileSize(file.size)}</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleRemoveFile(index)}
                className={styles.removeButton}
                disabled={disabled}
                aria-label={`Remover ${file.name}`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2"/>
                  <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {error ? (
        <div className={styles.feedback} role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
};

export default FileUploadBase;
