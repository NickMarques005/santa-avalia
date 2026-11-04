import React, { useMemo } from "react";
import clsx from "clsx";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import styles from "./QuestionFieldTitleHeader.module.scss";
import { QuestionFieldTitleHeaderProps } from "./types";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { builderFieldTypeSelectDropdownOptions } from "@/features/form-builder/constants/builderFieldTypeSelectDropdown.options";
import AutoExpandTextarea from "@/shared/components/controls/textarea/AutoExpandTextArea";
import { getRequiredIcon } from "@/features/form-builder/helpers/question/requiredQuestionHelpers";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import { useInlineEditableField } from "@/shared/hooks/controls/useInlineEditableField";
import { LuListTree, LuImage } from "react-icons/lu";
import { useQuestionHasScoring } from "@/features/form-builder/hooks/scoring/useItemHasScoring";
import ScoringIndicator from "../ScoringIndicator";

const QuestionFieldTitleHeader: React.FC<QuestionFieldTitleHeaderProps> = ({
  questionId,
  questionTitle,
  questionType,
  description = "",
  isRequired,
  isSelected,
  isCollapsed = false,
  hasInlineImage = false,
  inlineImage,
  onQuestionTitleChange,
  onTypeChange,
  onToggleInlineImage,
  onDescriptionChange,
  className,
  themeColor = "blue",
}) => {
  const { hasFeature } = useFormContentFeature();

  const titleField = useInlineEditableField({
    value: questionTitle,
    onApply: (value) => onQuestionTitleChange?.(value),
    trim: true,
    allowEmpty: false,
  });

  const descriptionField = useInlineEditableField({
    value: description,
    onApply: (value) => onDescriptionChange?.(value),
    trim: false,
    allowEmpty: true,
  });

  const hasDescription = hasFeature(questionId, "description");

  const thumbnailDimensions = useMemo(() => {
    if (!inlineImage?.url) return null;
    const targetHeight = 42;
    let aspectRatio = inlineImage.dimensions?.aspectRatio;
    if (!aspectRatio && inlineImage.dimensions) {
      aspectRatio =
        inlineImage.dimensions.width / inlineImage.dimensions.height;
    }
    if (!aspectRatio) aspectRatio = 16 / 9;
    const calculatedWidth = targetHeight * aspectRatio;
    return { width: Math.round(calculatedWidth), height: targetHeight };
  }, [inlineImage]);

  const handleTitleEdit = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
  ) => {
    if (isSelected && !isCollapsed) {
      e.preventDefault();
      e.stopPropagation();
      titleField.startEditing();
    }
  };

  const handleDescriptionEdit = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    descriptionField.startEditing();
  };

  // getRequiredIcon retorna IconType — usamos como componente
  const RequiredIcon = isRequired ? getRequiredIcon(questionType) : null;

  // Selecionado já mostra o footer de peso; sem ele, o indicador sinaliza a pontuação.
  const hasScoring = useQuestionHasScoring(questionId);
  const showScoring = hasScoring && !isSelected;

  // Renderização colapsada
  if (isCollapsed) {
    return (
      <div
        className={clsx(styles.headerContainer, styles.collapsed, className)}
      >
        <div className={styles.topSection}>
          <div className={styles.collapsedTitleSection}>
            <span className={styles.titleText}>
              {questionTitle || "Pergunta sem título"}
            </span>
            {RequiredIcon && (
              <RequiredIcon
                size={16}
                className={clsx(styles.requiredBadge, "theme-badge-outline")}
                color="currentColor"
              />
            )}
            {showScoring && <ScoringIndicator />}
          </div>

          <div className={styles.actionsSection}>
            {hasInlineImage && inlineImage?.url && thumbnailDimensions && (
              <div
                className={styles.thumbnailContainer}
                style={{
                  width: `${thumbnailDimensions.width}px`,
                  height: `${thumbnailDimensions.height}px`,
                }}
              >
                <img
                  src={inlineImage.url}
                  alt={inlineImage.alt || "Imagem da questão"}
                  className={styles.thumbnailImage}
                />
              </div>
            )}
            <SelectDropdown<FormQuestionType>
              options={builderFieldTypeSelectDropdownOptions}
              selected={questionType}
              placeholder="Tipo de questão"
              icon={LuListTree}
              dropdownMaxWidth={280}
              variant="red"
              context="default"
              dropdownOptionActiveClassName="theme-dropdown-option-active"
              disabled={true}
            />
          </div>
        </div>

        {hasDescription && descriptionField.value && (
          <div className={styles.descriptionContainer}>
            <p
              className={clsx(
                styles.description,
                !descriptionField.value && styles.empty,
              )}
              onClick={handleDescriptionEdit}
              onMouseDown={handleDescriptionEdit}
            >
              {descriptionField.value || "Clique para adicionar uma descrição"}
            </p>
          </div>
        )}
      </div>
    );
  }

  // Renderização expandida
  return (
    <div className={clsx(styles.headerContainer, className)}>
      <div className={styles.topSection}>
        <div className={styles.titleSection}>
          {!titleField.isEditing ? (
            <div
              className={styles.titleDisplay}
              onClick={handleTitleEdit}
              onMouseDown={handleTitleEdit}
              onTouchStart={handleTitleEdit}
            >
              <span className={styles.titleText}>
                {questionTitle || "Pergunta sem título"}
              </span>
              {RequiredIcon && (
                <RequiredIcon
                  size={16}
                  className={clsx(styles.requiredBadge, "theme-badge-outline")}
                  color="currentColor"
                />
              )}
              {showScoring && <ScoringIndicator />}
            </div>
          ) : (
            <div
              className={clsx(styles.titleInputWrapper, "theme-input-border")}
            >
              <AutoExpandTextarea
                value={titleField.value}
                onValueChange={titleField.setValue}
                onBlur={titleField.handleBlur}
                onKeyDown={titleField.handleKeyDown}
                placeholder="Digite a pergunta"
                className={clsx(styles.titleInput)}
                fontSize={16}
                fontWeight={500}
                fontFamily="inherit"
                lineHeight={1.4}
                color="#202124"
                autoFocus
                minRows={1}
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
              />
              {RequiredIcon && (
                <RequiredIcon
                  size={16}
                  className={clsx(styles.requiredBadge, "theme-badge-outline")}
                  color="currentColor"
                />
              )}
            </div>
          )}
        </div>

        {isSelected && !titleField.isEditing && (
          <div className={styles.actionsSection}>
            <IconToggleButton
              icon={LuImage}
              iconSize={16}
              ariaLabel="Adicionar imagem inline"
              active={hasInlineImage}
              onClick={onToggleInlineImage}
              variant="outline"
              scheme="neutral"
              size="md"
              radius="rounded"
              className={clsx(hasInlineImage && "theme-toggle-btn")}
            />
            {onTypeChange && (
              <SelectDropdown<FormQuestionType>
                options={builderFieldTypeSelectDropdownOptions}
                selected={questionType}
                onChange={onTypeChange}
                placeholder="Tipo de questão"
                icon={LuListTree}
                dropdownMaxWidth={280}
                variant="red"
                context="default"
                dropdownClassName={clsx(themeColor && `theme-${themeColor}`)}
                dropdownOptionActiveClassName="theme-dropdown-option-active"
              />
            )}
          </div>
        )}
      </div>

      {hasDescription && !isCollapsed && (
        <>
          {!descriptionField.isEditing ? (
            <p
              className={clsx(
                styles.description,
                !descriptionField.value && styles.empty,
              )}
              onClick={handleDescriptionEdit}
              onMouseDown={handleDescriptionEdit}
              title="Clique para editar"
            >
              {descriptionField.value || "Clique para adicionar uma descrição"}
            </p>
          ) : (
            <div
              className={clsx(
                styles.descriptionInputWrapper,
                "theme-input-border",
              )}
            >
              <AutoExpandTextarea
                value={descriptionField.value}
                onValueChange={descriptionField.setValue}
                onBlur={descriptionField.handleBlur}
                onKeyDown={descriptionField.handleKeyDown}
                placeholder="Descrição da pergunta"
                className={clsx(styles.descriptionInput, "theme-input-border")}
                fontSize={14}
                fontWeight={400}
                lineHeight={1.4}
                color="#5f6368"
                autoFocus
                minRows={1}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default QuestionFieldTitleHeader;
