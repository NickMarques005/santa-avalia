import React, { useState } from "react";
import clsx from "clsx";
import styles from "./BuilderItemTitleHeader.module.scss";
import { BuilderItemTitleHeaderProps } from "./types";
import AutoExpandTextarea from "@/shared/components/controls/textarea/AutoExpandTextArea";
import RemoteEditIndicator from "@/shared/components/collaboration/RemoteEditIndicator";

const BuilderItemTitleHeader: React.FC<BuilderItemTitleHeaderProps> = ({
  title = "",
  description,
  isSelected = false,
  isCollapsed = false,
  onTitleChange,
  onDescriptionChange,
  onTitleFocusChange,
  onDescriptionFocusChange,
  titleEditors = [],
  descriptionEditors = [],
  titlePlaceholder = "Título",
  descriptionPlaceholder = "Descrição",
  className,
}) => {
  const [editingTitle, setEditingTitle] = useState(false);
  const [editingDescription, setEditingDescription] = useState(false);
  const [localTitle, setLocalTitle] = useState(title);
  const [localDescription, setLocalDescription] = useState(description || "");

  const applyTitle = () => {
    setEditingTitle(false);
    onTitleFocusChange?.(false);
    if (localTitle.trim()) {
      onTitleChange?.(localTitle);
    } else {
      setLocalTitle(title || "");
    }
  };

  const handleTitleEdit = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
  ) => {
    if (isSelected && !isCollapsed) {
      e.preventDefault();
      e.stopPropagation();
      setEditingTitle(true);
      onTitleFocusChange?.(true);
    }
  };

  const applyDescription = () => {
    setEditingDescription(false);
    onDescriptionFocusChange?.(false);
    onDescriptionChange?.(localDescription);
  };

  const handleDescriptionEdit = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingDescription(true);
    onDescriptionFocusChange?.(true);
  };

  const hasDescription = description !== undefined;

  // Renderização colapsada
  if (isCollapsed) {
    return (
      <div
        className={clsx(styles.headerContainer, styles.collapsed, className)}
      >
        <div className={styles.collapsedTitleSection}>
          <span className={styles.titleText}>{title || titlePlaceholder}</span>
        </div>
        {hasDescription && localDescription && (
          <div className={styles.descriptionContainer}>
            <p className={styles.description}>{localDescription}</p>
          </div>
        )}
      </div>
    );
  }

  // Renderização expandida
  return (
    <div className={clsx(styles.headerContainer, className)}>
      <div className={styles.titleSection}>
        {!editingTitle ? (
          <div
            className={styles.titleDisplay}
            onClick={handleTitleEdit}
            onMouseDown={handleTitleEdit}
            onTouchStart={handleTitleEdit}
          >
            <span className={styles.titleText}>
              {title || titlePlaceholder}
            </span>
            {titleEditors.length > 0 && (
              <RemoteEditIndicator
                entries={titleEditors}
                className={styles.remoteEditIndicator}
              />
            )}
          </div>
        ) : (
          <div className={clsx(styles.titleInputWrapper, "theme-input-border")}>
            <AutoExpandTextarea
              value={localTitle}
              onValueChange={setLocalTitle}
              onBlur={applyTitle}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  applyTitle();
                }
                if (e.key === "Escape") {
                  setLocalTitle(title || "");
                  setEditingTitle(false);
                  onTitleFocusChange?.(false);
                }
              }}
              placeholder={titlePlaceholder}
              className={styles.titleInput}
              fontSize={16}
              fontWeight={500}
              fontFamily="inherit"
              lineHeight={1.4}
              color="#202124"
              autoFocus
              minRows={1}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            />
          </div>
        )}
      </div>

      {hasDescription && !isCollapsed && (
        <div className={styles.descriptionContainer}>
          {!editingDescription ? (
            <p
              className={clsx(
                styles.description,
                !localDescription && styles.empty,
              )}
              onClick={handleDescriptionEdit}
              onMouseDown={handleDescriptionEdit}
              title="Clique para editar"
            >
              {localDescription || descriptionPlaceholder}
            </p>
          ) : null}
          {descriptionEditors.length > 0 && (
            <RemoteEditIndicator
              entries={descriptionEditors}
              className={styles.remoteEditIndicator}
            />
          )}
          {editingDescription && (
            <div
              className={clsx(
                styles.descriptionInputWrapper,
                "theme-input-border",
              )}
            >
              <AutoExpandTextarea
                value={localDescription}
                onValueChange={setLocalDescription}
                onBlur={applyDescription}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setLocalDescription(description || "");
                    setEditingDescription(false);
                    onDescriptionFocusChange?.(false);
                  }
                }}
                placeholder={descriptionPlaceholder}
                className={clsx(styles.descriptionInput)}
                fontSize={14}
                fontWeight={400}
                lineHeight={1.4}
                color="#5f6368"
                autoFocus
                minRows={1}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BuilderItemTitleHeader;
