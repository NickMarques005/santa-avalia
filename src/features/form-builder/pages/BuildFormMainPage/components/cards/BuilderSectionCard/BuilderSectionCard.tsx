import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import styles from "./BuilderSectionCard.module.scss";
import { BuilderSectionCardProps } from "./types";
import { useSortableItem } from "@/shared/hooks/ui/useSortableItem";
import { useIsTouchMobileDevice } from "@/shared/hooks/ui/useIsTouchMobileDevice";
import { useMobileEditSelectionGesture } from "@/features/form-builder/hooks/builder-selection/useMobileEditSelectionGesture";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  builderSectionCardActionDropdownOptions,
  SectionActionValue,
} from "@/features/form-builder/constants/builderSectionCardActionDropdown.options";
import BuilderDropIndicator from "../../../../../components/drop/BuilderDropIndicator";
import AutoExpandTextarea from "@/shared/components/controls/textarea/AutoExpandTextArea";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import { useFormBuilderSelection } from "@/features/form-builder/contexts/FormBuilderSelectionContext";
import { useSectionScrollDataAttributes } from "../../../hooks/useBuilderScrollDataAttributes";
import { SelectedBuilderItem } from "@/shared/types/form-builder/form-builder-selection.types";
import { useEditSelectionHandlers } from "@/features/form-builder/hooks/builder-selection/useEditSelectionHandlers";
import { useBuilderClipboardMenu } from "@/features/form-builder/contexts/BuilderClipboardMenuContext";
import { useFormBuilderClipboard } from "@/features/form-builder/contexts/FormBuilderClipboardContext";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import {
  LuPen,
  LuCopyPlus,
  LuTrash2,
  LuEllipsisVertical,
  LuChevronsDown,
  LuChevronsUp,
  LuGripVertical,
  LuGripHorizontal,
} from "react-icons/lu";
import { BiCollapseVertical, BiExpandVertical } from "react-icons/bi";
import { useSectionHasScoring } from "@/features/form-builder/hooks/scoring/useItemHasScoring";
import ScoringIndicator from "../_parts/ScoringIndicator";

const BuilderSectionCard: React.FC<BuilderSectionCardProps> = ({
  id,
  sectionId,
  title,
  onDuplicate,
  onDelete,
  sectionNumber,
  showSectionBadge = true,
  totalSections,
  contentIds = [],
  className,
  theme = "blue",
  isCollapsed = false,
  isDragOverlayComponent = false,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const updateSection = useFormBuilderStore((s) => s.updateSection);
  const { attributes, listeners, setNodeRef, style, isDragging } =
    useSortableItem({
      id,
      axis: "y",
      disabled: isDragOverlayComponent,
    });
  const [editingTitle, setEditingTitle] = useState(false);
  const [localTitle, setLocalTitle] = useState(title ?? "");
  const {
    isSectionCollapsed,
    toggleSectionCollapse,
    toggleAllContentInSection,
    areAllContentCollapsedInSection,
  } = useFormBuilderCollapse();
  const clipboardMenu = useBuilderClipboardMenu();
  const { isItemBeingCut } = useFormBuilderClipboard();
  const isBeingCut = isItemBeingCut(sectionId);
  const { isItemSelected, selectSection } = useFormBuilderSelection();
  const scrollDataAttributes = useSectionScrollDataAttributes(sectionId);
  const { entriesByObject: awarenessEntries, setFocusedItem, releaseFocusedItem, remoteDragging } =
    useFormBuilderYjs();
  const presenceEntries = awarenessEntries.get(sectionId) ?? [];
  // Dimming remoto: alguém mais está arrastando esta seção agora? (só
  // indicador visual, nunca lock).
  const isBeingDraggedRemotely = remoteDragging.some(
    (state) => state.dragging?.sectionId === sectionId,
  );
  const isSelected = isItemSelected(sectionId, "section");
  const hasScoring = useSectionHasScoring(sectionId);
  const sectionCollapsedState = isSectionCollapsed(sectionId);
  const allContentCollapsed = useMemo(
    () => areAllContentCollapsedInSection(contentIds),
    [areAllContentCollapsedInSection, contentIds],
  );
  const sectionItem: SelectedBuilderItem = useMemo(
    () => ({
      id: sectionId,
      type: "section",
      sectionId: null,
    }),
    [sectionId],
  );
  const { handleClick: handleEditClick, shouldShowEditSelection } =
    useEditSelectionHandlers({
      item: sectionItem,
      onSelect: () => selectSection(sectionId),
    });

  // Seleção múltipla via toque e segure - mesma lógica/hook usado pelos
  // cards de conteúdo (BuilderContentItemBaseCard), pra que long press numa
  // seção entre no modo de seleção múltipla igual a um item de conteúdo.
  const isMobileDevice = useIsTouchMobileDevice();
  const {
    onTouchStart: onSectionTouchStart,
    onTouchMove,
    onTouchEnd,
    onTouchCancel,
    isTouchActive,
    handleEditSelectionClick,
  } = useMobileEditSelectionGesture({
    item: sectionItem,
    isMobileDevice,
  });

  // Nunca inicia o gesto de long press a partir dos botões da própria
  // header (colapsar, editar, duplicar, remover, dropdown "...") - eles já
  // têm as próprias ações de toque.
  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest('[role="button"]')) {
      return;
    }
    onSectionTouchStart(e);
  };

  useEffect(() => {
    setLocalTitle(title ?? "");
  }, [title]);
  // Publica/limpa o foco no Awareness do Yjs sempre que o modo de edição do
  // título muda — cobre todos os caminhos que ligam `editingTitle` (clique
  // no título, botão de lápis, dropdown de ações) sem precisar duplicar a
  // chamada em cada um.
  useEffect(() => {
    const item = { type: "section", id: sectionId, field: "title" } as const;
    if (editingTitle) setFocusedItem(item);
    else releaseFocusedItem(item);
  }, [editingTitle, sectionId, setFocusedItem, releaseFocusedItem]);
  const applyTitle = () => {
    setEditingTitle(false);
    const trimmedTitle = localTitle.trim();
    if (trimmedTitle !== (title ?? "")) {
      updateSection(sectionId, { title: trimmedTitle });
    }
  };
  const toggleEditingTitle = () => {
    if (editingTitle) {
      applyTitle();
    } else {
      setEditingTitle(true);
    }
  };
  const handleTitleEditClick = (e: React.MouseEvent<HTMLHeadingElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingTitle(true);
  };
  const handleTitleEditTouch = (e: React.TouchEvent<HTMLHeadingElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingTitle(true);
  };
  const safeLocalTitle = String(localTitle || "");
  const handleHeaderClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      editingTitle ||
      (e.target as HTMLElement).closest("button") ||
      (e.target as HTMLElement).closest('[role="button"]')
    ) {
      return;
    }
    if (handleEditSelectionClick(e)) return;
    handleEditClick(e);
  };

  const DragIcon = isMobileLargeDown ? LuGripHorizontal : LuGripVertical;

  const dragIconSize = isMobileLargeDown ? 24 : 22;
  const handleSectionActionSelect = (value: SectionActionValue) => {
    switch (value) {
      case "edit-section":
        toggleEditingTitle();
        break;
      case "duplicate-section":
        onDuplicate?.(sectionId);
        break;
      case "remove-section":
        onDelete?.(sectionId);
        break;
      default:
        break;
    }
  };
  const handleDuplicateClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDuplicate?.(sectionId);
  };
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.(sectionId);
  };
  const handleToggleCollapse = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSectionCollapse(sectionId);
  };

  // Usa o prop isCollapsed se fornecido, senão usa o estado interno
  const actuallyCollapsed = isCollapsed ?? sectionCollapsedState;

  return (
    <div
      ref={setNodeRef}
      style={style}
      // Mantém o elemento no DOM mas oculta visualmente
      data-dragging={isDragging ? "true" : "false"}
    >
      {isDragging ? (
        // Quando arrastando, mostra apenas o drop indicator
        <BuilderDropIndicator
          key="drop-indicator"
          formTheme={theme}
          isSection
        />
      ) : (
        // Quando não estiver arrastando, mostra o conteúdo normal
        <motion.div
          key="section"
          initial={{
            opacity: 0,
            y: -10,
          }}
          animate={{
            opacity: isBeingCut ? 0.75 : isBeingDraggedRemotely ? 0.5 : 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -10,
          }}
          transition={{
            duration: 0.2,
          }}
          className={clsx(
            styles.sectionCard,
            isBeingCut && styles.itemCut,
            isBeingDraggedRemotely && styles.remoteDragging,
            className,
          )}
        >
          {sectionNumber && totalSections && showSectionBadge && (
            <div className={clsx(styles.sectionBadge, "theme-badge")}>
              Seção {sectionNumber} de {totalSections}
            </div>
          )}

          <div
            className={clsx(
              styles.headerTitleCard,
              "theme-checkmark",
              "theme-card-selection",
              "theme-edit-checkmark",
              isSelected && "selected",
              shouldShowEditSelection && "editSelected",
              isBeingCut && styles.itemCut,
            )}
            onClick={handleHeaderClick}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onTouchCancel={onTouchCancel}
            onContextMenu={(e) => {
              // Mesmo motivo do BuilderContentItemBaseCard: em touch, o menu
              // de contexto flutuante funciona mal em telas pequenas - a
              // BuilderMobileSelectionToolbar cuida das ações de seleção lá.
              // isTouchActive() é a fonte síncrona (não depende de
              // isMobileDevice já ter assentado).
              if (isMobileDevice || isTouchActive()) {
                e.preventDefault();
                return;
              }
              clipboardMenu.handleSectionContextMenu(e, sectionId);
            }}
            {...scrollDataAttributes}
          >
            <div
              className={clsx(
                styles.dragHandle,
                "theme-drag-handle",
                isSelected && "selected",
              )}
              {...attributes}
              {...listeners}
              title="Arrastar seção"
              aria-label="Arrastar seção"
              onClick={(e) => e.stopPropagation()}
            >
              {DragIcon && (
                <DragIcon size={dragIconSize} color="currentColor" />
              )}
            </div>

            <div
              className={clsx(
                styles.editSelectionOverlay,
                "theme-edit-overlay",
              )}
            />

            <div className={styles.headerContent}>
              <div className={styles.headerTitleContainer}>
                {presenceEntries.length > 0 && (
                  <ObjectPresenceBadge
                    entries={presenceEntries}
                    labelRenderer={(entry) => `${entry.actor.name} está editando`}
                  />
                )}
                <div
                  className={clsx(
                    styles.titleWrapper,
                    editingTitle && "theme-input-border",
                  )}
                >
                  {!editingTitle ? (
                    <h3
                      className={styles.titleText}
                      onClick={handleTitleEditClick}
                      onTouchStart={handleTitleEditTouch}
                      title="Clique para editar"
                    >
                      {safeLocalTitle || "Título da seção"}
                    </h3>
                  ) : (
                    <AutoExpandTextarea
                      value={safeLocalTitle}
                      onValueChange={setLocalTitle}
                      onBlur={applyTitle}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          applyTitle();
                        }
                        if (e.key === "Escape") {
                          setLocalTitle(title ?? "");
                          setEditingTitle(false);
                        }
                      }}
                      placeholder="Título da seção"
                      className={styles.titleInput}
                      fontWeight={500}
                      fontFamily="var(--font-heading, 'Inter')"
                      lineHeight={1.4}
                      color="#202124"
                      autoFocus
                      minRows={1}
                    />
                  )}
                </div>
              </div>

              <div
                className={styles.actions}
                onClick={(e) => e.stopPropagation()}
              >
                {hasScoring && <ScoringIndicator />}
                <IconToggleButton
                  icon={
                    actuallyCollapsed ? BiExpandVertical : BiCollapseVertical
                  }
                  iconSize={18}
                  ariaLabel={actuallyCollapsed ? "Abrir seção" : "Fechar seção"}
                  title={actuallyCollapsed ? "Abrir seção" : "Fechar seção"}
                  variant="filled"
                  scheme="white"
                  size="md"
                  active={actuallyCollapsed}
                  onClick={handleToggleCollapse}
                />

                {contentIds && contentIds.length > 0 && !actuallyCollapsed && (
                  <IconToggleButton
                    icon={allContentCollapsed ? LuChevronsUp : LuChevronsDown}
                    iconSize={18}
                    ariaLabel={
                      allContentCollapsed
                        ? "Abrir todos os itens"
                        : "Fechar todos os itens"
                    }
                    title={
                      allContentCollapsed
                        ? "Abrir todos os itens"
                        : "Fechar todos os itens"
                    }
                    variant="filled"
                    scheme="white"
                    size="md"
                    active={allContentCollapsed}
                    onClick={() => toggleAllContentInSection(contentIds)}
                  />
                )}

                {!isMobileLargeDown ? (
                  <>
                    <IconToggleButton
                      icon={LuPen}
                      iconSize={18}
                      ariaLabel="Editar título"
                      title="Editar título"
                      variant="filled"
                      scheme="white"
                      size="sm"
                      active={editingTitle}
                      disabled={isBeingCut}
                      onClick={toggleEditingTitle}
                    />
                    <IconToggleButton
                      icon={LuCopyPlus}
                      iconSize={18}
                      ariaLabel="Duplicar seção"
                      title="Duplicar seção"
                      variant="filled"
                      scheme="white"
                      size="sm"
                      disabled={isBeingCut}
                      onClick={handleDuplicateClick}
                    />
                    <IconToggleButton
                      icon={LuTrash2}
                      iconSize={18}
                      ariaLabel="Remover seção"
                      title="Remover seção"
                      variant="outline"
                      scheme="danger"
                      size="sm"
                      disabled={isBeingCut}
                      onClick={handleDeleteClick}
                    />
                  </>
                ) : (
                  <ActionDropdown
                    icon={LuEllipsisVertical}
                    iconSize={18}
                    actions={builderSectionCardActionDropdownOptions}
                    onSelect={(v: SectionActionValue) =>
                      handleSectionActionSelect(v)
                    }
                    ariaLabel="Mais ações"
                    showChevron={false}
                    radius="circle"
                    disabled={isBeingCut}
                  />
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default BuilderSectionCard;
