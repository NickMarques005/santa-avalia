import React, { useRef, useState, useCallback } from "react";
import clsx from "clsx";
import styles from "./FilePlaceholder.module.scss";
import { FilePlaceholderProps } from "./types";
const FilePlaceholder: React.FC<FilePlaceholderProps> = ({
  onFileSelect,
  accept = "*",
  maxSizeInMB = 50,
  dragText = "Solte o arquivo aqui",
  clickText = "Clique ou arraste para adicionar",
  hintText = "Qualquer tipo de arquivo até 50MB",
  icon = "LuFileText",
  iconSize = 32,
  iconColor = "#9aa0a6",
  multiple = false,
  className,
  style
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const processFiles = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) return;
    const filesArray = Array.from(files);

    // Verifica tamanho dos arquivos
    const oversizedFiles = filesArray.filter(file => maxSizeInMB && file.size > maxSizeInMB * 1024 * 1024);
    if (oversizedFiles.length > 0) {
      alert(`Arquivo(s) muito grande(s). Tamanho máximo: ${maxSizeInMB}MB`);
      return;
    }
    if (multiple) {
      onFileSelect(filesArray);
    } else {
      onFileSelect([filesArray[0]]);
    }
  }, [onFileSelect, maxSizeInMB, multiple]);
  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
    e.target.value = "";
  }, [processFiles]);
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  }, [processFiles]);
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);
  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.currentTarget === e.target) {
      setIsDragging(false);
    }
  }, []);
  return <div className={clsx(styles.placeholderWrapper, className, {
    [styles.dragging]: isDragging
  })} onDrop={handleDrop} onDragOver={handleDragOver} onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} style={style}>
      <div className={styles.placeholder} onClick={() => fileInputRef.current?.click()}>
        {icon && <icon size={iconSize} color={iconColor} />}
        <span className={styles.placeholderText}>
          {isDragging ? dragText : clickText}
        </span>
        {hintText && <span className={styles.placeholderHint}>{hintText}</span>}
      </div>

      <input ref={fileInputRef} type="file" accept={accept} multiple={multiple} onChange={handleFileChange} className={styles.hiddenInput} />
    </div>;
};
export default FilePlaceholder;