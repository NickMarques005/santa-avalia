import React, { useRef, useState, useCallback } from "react";
import clsx from "clsx";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import styles from "./InlineImageField.module.scss";
import { InlineImageFieldProps } from "./types";
import {
  inlineImageActionDropdownOptions,
  InlineImageActionType,
} from "@/shared/constants/options/dropdown/image/inlineImageActionDropdown.options";
import ResizableImage from "@/shared/components/primitives/image/ResizableImage/ResizableImage";
import { LuImage } from "react-icons/lu";

const InlineImageField: React.FC<InlineImageFieldProps> = ({
  imageUrl,
  alignment = "start",
  width = 500,
  aspectRatio,
  caption,
  onAlignmentChange,
  onWidthChange,
  onCaptionChange,
  onImageChange,
  onImageRemove,
  maxContainerWidth = 800,
  showCaption = false,
  className,
}) => {
  const [editingCaption, setEditingCaption] = useState(false);
  const [localCaption, setLocalCaption] = useState(caption || "");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleActionSelect = useCallback(
    (action: InlineImageActionType) => {
      switch (action) {
        case "align-left":
          onAlignmentChange?.("start");
          break;
        case "align-center":
          onAlignmentChange?.("center");
          break;
        case "align-right":
          onAlignmentChange?.("end");
          break;
        case "change":
          fileInputRef.current?.click();
          break;
        case "remove":
          onImageRemove?.();
          break;
        case "add-caption":
          // Feature controlada externamente
          break;
      }
    },
    [onAlignmentChange, onImageRemove],
  );
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          onImageChange?.(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
      e.target.value = "";
    },
    [onImageChange],
  );
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          onImageChange?.(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
    [onImageChange],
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
  const applyCaptionChange = useCallback(() => {
    setEditingCaption(false);
    onCaptionChange?.(localCaption);
  }, [localCaption, onCaptionChange]);
  const handleCaptionKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") {
        applyCaptionChange();
      } else if (e.key === "Escape") {
        setLocalCaption(caption || "");
        setEditingCaption(false);
      }
    },
    [caption, applyCaptionChange],
  );
  return (
    <div className={clsx(styles.inlineImageContainer, className)}>
      {!imageUrl ? (
        <div
          className={clsx(styles.imagePlaceholderWrapper, {
            [styles.dragging]: isDragging,
          })}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
        >
          <div
            className={styles.imagePlaceholder}
            onClick={() => fileInputRef.current?.click()}
          >
            <LuImage size={32} color="#9aa0a6" />
            <span className={styles.placeholderText}>
              {isDragging
                ? "Solte a imagem aqui"
                : "Clique ou arraste para adicionar"}
            </span>
            <span className={styles.placeholderHint}>JPG ou PNG até 10MB</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className={styles.hiddenInput}
          />
        </div>
      ) : (
        <div
          className={clsx(
            styles.imageOuterWrapper,
            styles[`align-${alignment}`],
          )}
        >
          <div className={styles.actionMenu}>
            <ActionDropdown
              iconSize={25}
              actions={inlineImageActionDropdownOptions}
              onSelect={handleActionSelect}
              variant="toggle-icon-light"
              radius="circle"
              ariaLabel="Opções da imagem"
              dropdownMaxWidth={220}
              toggleDropdownStyle={{
                width: 60,
                height: 60,
              }}
            />
          </div>

          <div className={styles.imageWrapper}>
            <ResizableImage
              src={imageUrl}
              alt={caption || "Imagem"}
              initialWidth={width}
              maxWidth={maxContainerWidth}
              aspectRatio={aspectRatio}
              onResize={onWidthChange}
              onResizeStop={onWidthChange}
            />
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className={styles.hiddenInput}
          />
        </div>
      )}

      {showCaption && imageUrl && (
        <div
          className={clsx(
            styles.captionContainer,
            styles[`align-${alignment}`],
          )}
          style={{
            maxWidth: `${width}px`,
          }}
        >
          {editingCaption ? (
            <input
              type="text"
              value={localCaption}
              onChange={(e) => setLocalCaption(e.target.value)}
              onBlur={applyCaptionChange}
              onKeyDown={handleCaptionKeyDown}
              placeholder="Digite a legenda da imagem..."
              className={styles.captionInput}
              autoFocus
            />
          ) : (
            <div
              className={styles.captionDisplay}
              onClick={() => setEditingCaption(true)}
            >
              {localCaption || "Clique para adicionar legenda"}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default InlineImageField;
