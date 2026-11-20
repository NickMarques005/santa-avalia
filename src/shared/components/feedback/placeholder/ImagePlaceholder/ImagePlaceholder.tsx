import React, { useRef, useState, useCallback } from "react";
import clsx from "clsx";
import styles from "./ImagePlaceholder.module.scss";
import { ImagePlaceholderProps } from "./types";
import { LuImagePlus } from "react-icons/lu";
import { requestToastService } from "@/resources/toast/requestToastService";

const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  onImageSelect,
  accept = "image/*",
  maxSizeInMB = 10,
  dragText = "Solte a imagem aqui",
  clickText = "Clique ou arraste para adicionar",
  hintText = "JPG ou PNG até 10MB",
  icon: Icon = LuImagePlus,
  iconSize = 32,
  iconColor = "#9aa0a6",
  className,
  style,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        // Verifica tamanho do arquivo
        if (maxSizeInMB && file.size > maxSizeInMB * 1024 * 1024) {
          requestToastService.error(`Arquivo muito grande. Tamanho máximo: ${maxSizeInMB}MB`);
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          onImageSelect(reader.result as string, file);
        };
        reader.readAsDataURL(file);
      }
      e.target.value = "";
    },
    [onImageSelect, maxSizeInMB],
  );
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        // Verifica tamanho do arquivo
        if (maxSizeInMB && file.size > maxSizeInMB * 1024 * 1024) {
          requestToastService.error(`Arquivo muito grande. Tamanho máximo: ${maxSizeInMB}MB`);
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          onImageSelect(reader.result as string, file);
        };
        reader.readAsDataURL(file);
      }
    },
    [onImageSelect, maxSizeInMB],
  );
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

  return (
    <div
      className={clsx(styles.placeholderWrapper, className, {
        [styles.dragging]: isDragging,
      })}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      style={style}
    >
      <div
        className={styles.placeholder}
        onClick={() => fileInputRef.current?.click()}
      >
        {Icon && <Icon size={iconSize} color={iconColor} />}
        <span className={styles.placeholderText}>
          {isDragging ? dragText : clickText}
        </span>
        {hintText && <span className={styles.placeholderHint}>{hintText}</span>}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className={styles.hiddenInput}
      />
    </div>
  );
};
export default ImagePlaceholder;
