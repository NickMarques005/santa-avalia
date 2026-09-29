import React, { useRef, useState } from "react";
import clsx from "clsx";
import { MdEdit, MdImage } from "react-icons/md";
import { LuTrash } from "react-icons/lu";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { ImageUploadFieldProps } from "./types";
import styles from "./ImageUploadField.module.scss";

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  previewUrl,
  uploading = false,
  onSelectImage,
  onRemoveImage,
  onDropFile,
  disabled = false,
  size = 160,
  aspectRatio = 1,
  variant = "red",
  placeholderIcon: PlaceholderIcon = MdImage,
  placeholderText = "Adicionar imagem",
  uploadingText = "Enviando...",
  alt = "Imagem",
  accept = "image/jpeg,image/png,image/webp",
  className,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const isDisabled = disabled || uploading;
  const canDrop = !!onDropFile && !isDisabled;
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const dragCounter = useRef(0);

  const handlePick = () => {
    if (!isDisabled) inputRef.current?.click();
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    if (!canDrop) return;
    e.preventDefault();
    dragCounter.current += 1;
    setIsDraggingOver(true);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    if (!canDrop) return;
    e.preventDefault();
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (!canDrop) return;
    e.preventDefault();
    dragCounter.current = Math.max(0, dragCounter.current - 1);
    if (dragCounter.current === 0) setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (!canDrop) return;
    e.preventDefault();
    dragCounter.current = 0;
    setIsDraggingOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onDropFile?.(file);
  };

  // iconContainer/texto/botões de ação escalam com `size` via clamp() na
  // scss (usando --upload-size) — só o que precisa virar número em JS (prop
  // `size` dos ícones react-icons, e a decisão de esconder o texto quando
  // não cabe) fica aqui.
  const clampNum = (min: number, val: number, max: number) =>
    Math.round(Math.min(max, Math.max(min, val)));
  const iconGlyphSize = clampNum(14, size * 0.22, 28);
  const loaderSize = clampNum(14, size * 0.18, 20);
  const actionIconSize = clampNum(11, size * 0.15, 16);
  // abaixo disso não sobra espaço pra ícone + texto sem espremer — mostra só
  // o ícone (ex: avatar pequeno de responsável acadêmico, size 56).
  const showPlaceholderText = size >= 72;

  return (
    <div
      className={clsx(styles.wrapper, className)}
      style={
        {
          width: Math.round(size * aspectRatio),
          height: size,
          "--upload-size": `${size}px`,
        } as React.CSSProperties
      }
    >
      <div
        className={clsx(
          styles.box,
          styles[`variant-${variant}`],
          isDraggingOver && styles.boxDragging,
        )}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {previewUrl ? (
          <img src={previewUrl} alt={alt} className={styles.image} />
        ) : (
          <div className={styles.placeholderOverlay} onClick={handlePick}>
            <div className={styles.iconContainer}>
              {uploading ? (
                <BaseLoader color="#9CA3AF" size={loaderSize} />
              ) : (
                <PlaceholderIcon size={iconGlyphSize} color="#9CA3AF" />
              )}
            </div>
            {showPlaceholderText && (
              <span className={styles.placeholderText}>
                {uploading ? uploadingText : placeholderText}
              </span>
            )}
          </div>
        )}

        {previewUrl && (
          <div className={styles.imageOverlay} onClick={handlePick} />
        )}

        {previewUrl && (
          <div className={styles.imageActionsContainer}>
            <button
              type="button"
              className={styles.circleButton}
              onClick={handlePick}
              disabled={isDisabled}
              aria-label="Trocar imagem"
            >
              <MdEdit size={actionIconSize} color="#fff" />
            </button>
            {onRemoveImage && (
              <button
                type="button"
                className={styles.circleButton}
                onClick={onRemoveImage}
                disabled={isDisabled}
                aria-label="Remover imagem"
              >
                <LuTrash size={actionIconSize} color="#fff" />
              </button>
            )}
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className={styles.hiddenFileInput}
        onChange={onSelectImage}
        disabled={isDisabled}
      />
    </div>
  );
};

export default ImageUploadField;
