import React, { useRef, useState, useCallback, useMemo } from "react";
import clsx from "clsx";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ResizableImage from "@/shared/components/primitives/image/ResizableImage/ResizableImage";
import ImagePlaceholder from "@/shared/components/feedback/placeholder/ImagePlaceholder/ImagePlaceholder";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import styles from "./BuilderQuestionFieldInlineImage.module.scss";
import { BuilderQuestionFieldInlineImageProps } from "./types";
import {
  inlineImageActionDropdownOptions,
  InlineImageActionType,
} from "@/features/form-builder/constants/inlineImageActionDropdown.options";

const BuilderQuestionFieldInlineImage: React.FC<
  BuilderQuestionFieldInlineImageProps
> = ({
  imageUrl,
  alignment = "start",
  width,
  aspectRatio,
  caption,
  onAlignmentChange,
  onResizeComplete,
  onCaptionChange,
  onImageChange,
  onImageRemove,
  maxContainerWidth,
  uploading = false,
  className,
}) => {
  const [showCaptionInput, setShowCaptionInput] = useState(!!caption);
  const [editingCaption, setEditingCaption] = useState(false);
  const [localCaption, setLocalCaption] = useState(caption || "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Converte maxContainerWidth para número
  const maxWidthPx = useMemo(() => {
    if (typeof maxContainerWidth === "number") {
      return maxContainerWidth;
    }
    if (typeof maxContainerWidth === "string") {
      return parseInt(maxContainerWidth, 10) || 1200;
    }
    return 1200;
  }, [maxContainerWidth]);

  // Ações do dropdown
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
          setShowCaptionInput(false);
          setLocalCaption("");
          break;
        case "add-caption":
          setShowCaptionInput(true);
          setEditingCaption(true);
          break;
      }
    },
    [onAlignmentChange, onImageRemove],
  );

  // File input change — upload real via Cloudinary (parent trata o arquivo)
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onImageChange?.(file);
      }
      e.target.value = "";
    },
    [onImageChange],
  );

  // Placeholder image select
  const handleImageSelect = useCallback(
    (_dataUrl: string, file: File) => {
      onImageChange?.(file);
    },
    [onImageChange],
  );

  // Caption handlers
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

  // Resize complete handler
  const handleResizeStop = useCallback(
    (newWidth: number, newHeight: number) => {
      console.log("✅ Resize completo:", { newWidth, newHeight });

      if (onResizeComplete) {
        onResizeComplete(newWidth, newHeight);
      }
    },
    [onResizeComplete],
  );

  return (
    <div className={clsx(styles.inlineImageContainer, className)}>
      {!imageUrl ? (
        <ImagePlaceholder onImageSelect={handleImageSelect} />
      ) : (
        <div
          className={clsx(
            styles.imageOuterWrapper,
            styles[`align-${alignment}`],
          )}
          data-resizable-container // data attribute de identificação do container para cálculo de limites no ResizableImage
        >
          <div className={styles.actionMenu}>
            <ActionDropdown
              iconSize={24}
              actions={inlineImageActionDropdownOptions}
              onSelect={handleActionSelect}
              radius="circle"
              ariaLabel="Opções da imagem"
              showChevron={false}
              dropdownMaxWidth={220}
              toggleDropdownStyle={{
                width: 50,
                height: 50,
                background: "#fff",
              }}
            />
          </div>

          <div className={styles.imageWrapper}>
            <ResizableImage
              src={imageUrl}
              alt={caption || "Imagem inline"}
              initialWidth={width}
              maxWidth={maxWidthPx}
              minWidth={200}
              minHeight={100}
              aspectRatio={aspectRatio}
              lockAspectRatio={true}
              resizeHandles={["e", "w"]}
              onResizeStop={handleResizeStop}
            />
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className={styles.hiddenInput}
          />

          {uploading && (
            <div className={styles.uploadingOverlay}>
              <BaseLoader color="#1a73e8" size={24} />
            </div>
          )}
        </div>
      )}

      {showCaptionInput && imageUrl && (
        <div
          className={clsx(
            styles.captionContainer,
            styles[`align-${alignment}`],
          )}
          style={{ maxWidth: width ? `${width}px` : "500px" }}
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

export default BuilderQuestionFieldInlineImage;
