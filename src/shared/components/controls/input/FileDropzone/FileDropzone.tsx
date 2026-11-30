import React, { useRef, useState } from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import { LuFileUp } from "react-icons/lu";
import styles from "./FileDropzone.module.scss";

export interface FileDropzoneProps {
  /** Mesmo formato do `accept` do input (ex.: ".csv,text/csv"). */
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
  title?: React.ReactNode;
  /** Texto enquanto há um arquivo sobre a área. */
  dropTitle?: React.ReactNode;
  hint?: React.ReactNode;
  icon?: IconType;
  className?: string;
}

/**
 * Área de soltar/selecionar arquivos. O drag é contado na área toda (os dragenter/dragleave dos filhos se
 * compensam), então passar por cima do texto não perde o estado de arrastando.
 */
const FileDropzone: React.FC<FileDropzoneProps> = ({
  accept,
  multiple = false,
  disabled = false,
  onFiles,
  title = "Clique para escolher ou arraste o arquivo",
  dropTitle = "Solte o arquivo para enviar",
  hint,
  icon: Icon = LuFileUp,
  className,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const depth = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const hasFiles = (event: React.DragEvent) => Array.from(event.dataTransfer.types).includes("Files");

  const emit = (list: FileList | null) => {
    const files = Array.from(list ?? []);
    if (files.length) onFiles(multiple ? files : files.slice(0, 1));
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <label
      className={clsx(styles.dropzone, isDragging && styles.dragging, disabled && styles.disabled, className)}
      onDragEnter={(event) => {
        if (disabled || !hasFiles(event)) return;
        event.preventDefault();
        depth.current += 1;
        setIsDragging(true);
      }}
      onDragOver={(event) => {
        if (disabled || !hasFiles(event)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
      }}
      onDragLeave={() => {
        depth.current = Math.max(0, depth.current - 1);
        if (depth.current === 0) setIsDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        depth.current = 0;
        setIsDragging(false);
        if (!disabled) emit(event.dataTransfer.files);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className={styles.input}
        onChange={(event) => emit(event.target.files)}
      />
      <span className={styles.iconTile} aria-hidden>
        <Icon />
      </span>
      <span className={styles.title}>{isDragging ? dropTitle : title}</span>
      {hint && <span className={styles.hint}>{hint}</span>}
    </label>
  );
};

export default FileDropzone;
