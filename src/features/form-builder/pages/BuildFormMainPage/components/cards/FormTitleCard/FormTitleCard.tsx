import React, { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import styles from "./FormTitleCard.module.scss";
import { FormTitleCardProps } from "./types";
import AutoExpandTextarea from "@/shared/components/controls/textarea/AutoExpandTextArea";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";

const FormTitleCard: React.FC<FormTitleCardProps> = ({
  title,
  description,
  bannerUrl,
  imageReferenceUrl,
  onTitleChange,
  onDescriptionChange,
  editors = [],
  onTitleFocusChange,
  onDescriptionFocusChange,
}) => {
  const { isTabletSmallDown } = useResponsive();
  const [editingTitle, setEditingTitle] = useState(false);
  const [editingDescription, setEditingDescription] = useState(false);

  // State local para edição (UI responsiva)
  const [localTitle, setLocalTitle] = useState(title || "");
  const [localDescription, setLocalDescription] = useState(description || "");

  // Refs para rastrear se já está editando
  const isEditingTitleRef = useRef(false);
  const isEditingDescriptionRef = useRef(false);

  /**
   * Sincroniza state local com state store
   * Apenas quando NÃO está editando
   */
  useEffect(() => {
    if (!isEditingTitleRef.current) {
      setLocalTitle(title || "");
    }
  }, [title]);

  useEffect(() => {
    if (!isEditingDescriptionRef.current) {
      setLocalDescription(description || "");
    }
  }, [description]);

  /**
   * Aplica título quando termina de editar
   * Store aplica debounce internamente
   */
  const applyTitle = () => {
    setEditingTitle(false);
    isEditingTitleRef.current = false;
    onTitleFocusChange?.(false);

    // Só chama se mudou
    if (localTitle !== title) {
      onTitleChange?.(localTitle);
    }
  };

  /**
   * Aplica descrição quando termina de editar
   * Store aplica debounce internamente
   */
  const applyDescription = () => {
    setEditingDescription(false);
    isEditingDescriptionRef.current = false;
    onDescriptionFocusChange?.(false);

    // Só chama se mudou
    if (localDescription !== description) {
      onDescriptionChange?.(localDescription);
    }
  };

  const handleTitleEdit = (
    e: React.MouseEvent<HTMLHeadingElement, MouseEvent>,
  ) => {
    e.preventDefault();
    if (!isEditingTitleRef.current) onTitleFocusChange?.(true);
    setEditingTitle(true);
    isEditingTitleRef.current = true;
  };

  const handleDescriptionEdit = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) => {
    e.preventDefault();
    if (!isEditingDescriptionRef.current) onDescriptionFocusChange?.(true);
    setEditingDescription(true);
    isEditingDescriptionRef.current = true;
  };

  return (
    <>
      {bannerUrl && (
        <div className={clsx(styles.bannerWrapper, "theme-banner-bg")}>
          <img
            src={bannerUrl}
            alt="Banner do formulário"
            className={styles.bannerImage}
          />
          {imageReferenceUrl && isTabletSmallDown && (
            <div className={styles.miniImageWrapper}>
              <img
                src={imageReferenceUrl}
                alt="Imagem de referência"
                className={styles.referenceImage}
              />
            </div>
          )}
        </div>
      )}
      <div className={styles.titleCard}>
        <div className={clsx(styles.accentBar, "theme-accent-bar")} />
        {/* Quem está editando o cabeçalho agora: avatares no canto, como nos cards de pergunta */}
        {editors.length > 0 && (
          <ObjectPresenceBadge
            entries={editors}
            className={styles.presenceBadge}
            labelRenderer={(entry) => `${entry.actor.name} está editando`}
          />
        )}

        <div className={styles.content}>
          {imageReferenceUrl && !isTabletSmallDown && (
            <div className={styles.imageWrapper}>
              <img
                src={imageReferenceUrl}
                alt="Imagem de referência"
                className={styles.referenceImage}
              />
            </div>
          )}
          <div className={styles.infoContainer}>
            <div className={clsx(styles.titleWrapper, "theme-input-border")}>
              {!editingTitle ? (
                <h1
                  className={styles.title}
                  onClick={handleTitleEdit}
                  onMouseDown={handleTitleEdit}
                  title="Clique para editar"
                >
                  {localTitle || "Formulário sem título"}
                </h1>
              ) : (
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
                      isEditingTitleRef.current = false;
                      onTitleFocusChange?.(false);
                    }
                  }}
                  placeholder="Título do formulário"
                  className={clsx(styles.titleInput)}
                  fontWeight={500}
                  fontFamily="var(--font-heading)"
                  lineHeight={1.4}
                  color="#202124"
                  autoFocus
                  minRows={1}
                />
              )}
            </div>

            <div
              className={clsx(styles.descriptionWrapper, "theme-input-border")}
            >
              {!editingDescription ? (
                <div
                  className={clsx(
                    styles.description,
                    !localDescription && styles.empty,
                  )}
                  onClick={handleDescriptionEdit}
                  onMouseDown={handleDescriptionEdit}
                  title="Clique para editar"
                >
                  {localDescription || "Clique para adicionar uma descrição"}
                </div>
              ) : (
                <AutoExpandTextarea
                  value={localDescription}
                  onValueChange={setLocalDescription}
                  onBlur={applyDescription}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setLocalDescription(description || "");
                      setEditingDescription(false);
                      isEditingDescriptionRef.current = false;
                      onDescriptionFocusChange?.(false);
                    }
                  }}
                  placeholder="Descrição do formulário"
                  className={clsx(styles.descriptionInput)}
                  fontSize={14}
                  fontWeight={400}
                  lineHeight={1.5}
                  color="#5f6368"
                  autoFocus
                  minRows={1}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FormTitleCard;
