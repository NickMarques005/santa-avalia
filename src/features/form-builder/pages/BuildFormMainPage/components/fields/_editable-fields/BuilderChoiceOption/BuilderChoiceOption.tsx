import React, { useRef } from "react";
import clsx from "clsx";
import DefaultRadioButton from "@/shared/components/controls/input/DefaultRadioButton";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import styles from "./BuilderChoiceOption.module.scss";
import { BuilderChoiceOptionProps } from "./types";
import { useBuilderChoiceOption } from "../../../../hooks/useBuilderQuestionOption";
import { LuImage, LuX } from "react-icons/lu";

const BuilderChoiceOption: React.FC<BuilderChoiceOptionProps> = ({
  id,
  label,
  index,
  leadingType = "radio",
  isEditing,
  disabled = false,
  controlSize = 20,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onRemove,
  imageUrl,
  imageUploading = false,
  onImageSelect,
  onImageRemove,
  customActions,
  showImageButton = true,
  showRemoveButton = true,
  removeDisabled = false,
  className,
  questionId,
  optionType = "choice",
}) => {
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleImageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) onImageSelect?.(file);
  };
  const {
    localValue,
    isSelected,
    containerRef,
    inputRef,
    handleContainerClick,
    handleInputChange,
    handleInputBlur,
    handleInputKeyDown,
    handleInputClick,
  } = useBuilderChoiceOption({
    id,
    label,
    questionId,
    optionType,
    isEditing,
    disabled,
    onStartEdit,
    onSaveEdit,
    onCancelEdit,
  });

  // Renderiza elemento leading (esquerda)
  const renderLeading = () => {
    switch (leadingType) {
      case "radio":
        return (
          <DefaultRadioButton
            id={id}
            checked={false}
            disabled
            size={controlSize}
          />
        );
      case "checkbox":
        return (
          <DefaultCheckbox
            id={id}
            checked={false}
            disabled
            size={controlSize}
          />
        );
      case "number":
        return (
          <span id={id} className={styles.optionNumber}>
            {index}.
          </span>
        );
      case "none":
        return null;
      default:
        return null;
    }
  };

  // Modo preview (resposta/visualização)
  if (disabled) {
    return (
      <div className={clsx(styles.optionPreview, className)}>
        {renderLeading()}
        {imageUrl && (
          <img src={imageUrl} alt="" className={styles.optionThumbnail} />
        )}
        <span className={styles.optionLabel}>{label}</span>
      </div>
    );
  }

  // Modo builder (edição)
  return (
    <div
      ref={containerRef}
      className={clsx(
        styles.optionBuilder,
        "theme-choice-container",
        isSelected && "theme-choice-selected",
        isSelected && styles.optionSelected,
        className,
      )}
      onClick={handleContainerClick}
      data-option-id={id}
      data-option-type={optionType}
      data-selected={isSelected}
    >
      {renderLeading()}

      {(imageUrl || imageUploading) && (
        <div className={styles.optionThumbnailWrapper}>
          {imageUrl && (
            <img
              src={imageUrl}
              alt=""
              className={styles.optionThumbnail}
              onClick={(e) => {
                e.stopPropagation();
                imageInputRef.current?.click();
              }}
            />
          )}
          {imageUploading && (
            <div className={styles.optionThumbnailLoading}>
              <BaseLoader color="#1a73e8" size={14} />
            </div>
          )}
          {imageUrl && !imageUploading && (
            <button
              type="button"
              className={styles.optionThumbnailRemove}
              aria-label="Remover imagem da opção"
              onClick={(e) => {
                e.stopPropagation();
                onImageRemove?.();
              }}
            >
              <LuX size={10} />
            </button>
          )}
        </div>
      )}

      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          className={clsx(styles.optionInput, "theme-choice-input")}
          value={localValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onBlur={handleInputBlur}
          onKeyDown={handleInputKeyDown}
          onClick={handleInputClick}
        />
      ) : (
        <span className={styles.optionEditableLabel}>{label}</span>
      )}

      <div className={styles.optionActions}>
        {showImageButton && !isEditing && !imageUrl && (
          <IconToggleButton
            icon={LuImage}
            iconSize={16}
            ariaLabel="Adicionar imagem"
            onClick={(e) => {
              e.stopPropagation();
              imageInputRef.current?.click();
            }}
            variant="ghost"
            scheme={"neutral"}
            size="sm"
            radius="circle"
            disabled={imageUploading}
            className={styles.imageOptionBtn}
          />
        )}

        {showImageButton && (
          <input
            ref={imageInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onClick={(e) => e.stopPropagation()}
            onChange={handleImageInputChange}
            className={styles.hiddenInput}
          />
        )}

        {customActions}

        {showRemoveButton && !isEditing && (
          <IconToggleButton
            icon={LuX}
            iconSize={20}
            ariaLabel="Remover opção"
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
            variant="ghost"
            scheme={"neutral"}
            size="sm"
            radius="circle"
            disabled={removeDisabled}
            title="Remover opção"
          />
        )}
      </div>
    </div>
  );
};

export default BuilderChoiceOption;
