import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import styles from "./BuilderContentItemBaseCard.module.scss";
import { useSortableItem } from "../../../../../hooks/ui/useSortableItem";
import { isTouchDevice } from "@/shared/utils/ui/mobile/isTouchMobile";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { BuilderContentItemBaseCardProps } from "./types";
import BuilderItemFooterActions from "../_pieces/BuilderItemFooterActions";
import { FormContentFeature } from "@/shared/types/features/form/form-feature.types";
import { useBuilderClipboardMenu } from "@/features/form-builder/contexts/BuilderClipboardMenuContext";
import { useFormBuilderClipboard } from "@/features/form-builder/contexts/FormBuilderClipboardContext";
import BuilderDropBackground from "../../../../../components/drop/BuilderDropBackground";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";
import { LuGripHorizontal } from "react-icons/lu";

const BuilderContentItemBaseCard = <
  TFeature extends FormContentFeature = FormContentFeature,
>({
  id,
  itemId,
  sectionId,
  itemType,
  questionType,
  isSelected,
  isEditSelected = false,
  children,
  onSelect,
  onEditSelect,
  onClearSelection,
  onDuplicate,
  onDelete,
  availableFeatures,
  activeFeatures,
  onToggleFeature,
  showRequiredButton = false,
  isRequired = false,
  onToggleRequired,
  themeColor = "blue",
  className,
  isDragOverlayComponent = false,
  "data-builder-item-id": dataItemId,
  "data-builder-item-type": dataItemType,
}: BuilderContentItemBaseCardProps<TFeature>) => {
  const { isMobileLargeDown } = useResponsive();
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const { dropOverlayHeight } = useBuilderDnd();
  const { isContentCollapsed, toggleContentCollapse } =
    useFormBuilderCollapse();

  const isCollapsed = isContentCollapsed(itemId);
  const clipboardMenu = useBuilderClipboardMenu();
  const { isItemBeingCut } = useFormBuilderClipboard();

  const isBeingCut = isItemBeingCut(itemId);
  const { attributes, listeners, setNodeRef, style, isDragging } =
    useSortableItem({
      id,
      axis: "y",
      disabled: isDragOverlayComponent,
    });

  const handleClick = (e: React.MouseEvent) => {
    if (onEditSelect) {
      onEditSelect(e);
    } else {
      onSelect?.();
    }
  };

  useEffect(() => {
    const checkDevice = () => {
      const isMobile = isTouchDevice();
      setIsMobileDevice(isMobile);
      if (isMobile) setIsHovered(true);
    };
    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  const handleMouseEnter = () => {
    if (!isMobileDevice) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (!isMobileDevice) setIsHovered(false);
  };
  const handleToggleCollapse = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    toggleContentCollapse(itemId);
  };

  const handleDuplicate = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onDuplicate?.();
  };

  const handleDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onDelete?.();
    if (isSelected) onClearSelection?.();
  };

  const dragIconSize = isMobileLargeDown ? 24 : 22;

  // RENDERIZAÇÃO CONDICIONAL:
  // Durante drag: Renderiza apenas BuilderDropBackground
  // Fora de drag: Renderiza card normal
  return (
    <div
      ref={setNodeRef}
      style={style}
      data-builder-item-id={dataItemId}
      data-builder-item-type={dataItemType}
    >
      {isDragging ? (
        // DRAGGING: Mostra Drop Background
        <BuilderDropBackground
          themeColor={themeColor}
          minHeight={dropOverlayHeight || 120}
        />
      ) : (
        // NÃO DRAGGING: Mostra Card Normal
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.98,
          }}
          animate={{
            opacity: isBeingCut ? 0.5 : 1,
            scale: 1,
          }}
          layout={"position"}
          exit={{
            opacity: 0,
            scale: 0.98,
          }}
          transition={{
            opacity: {
              duration: 0.2,
              ease: "easeOut",
            },
            scale: {
              duration: 0.25,
              ease: [0.34, 1.56, 0.64, 1],
            },
            layout: {
              type: "spring",
              stiffness: 350,
              damping: 28,
              mass: 0.75,
            },
          }}
          className={clsx(
            styles.itemCard,
            "theme-checkmark",
            "theme-card-selection",
            "theme-edit-checkmark",
            isSelected && "selected",
            isSelected && styles.selected,
            isEditSelected && "editSelected",
            isMobileDevice && styles.mobileDevice,
            isCollapsed && styles.collapsed,
            isBeingCut && styles.itemCut,
            className,
          )}
          onClick={handleClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onContextMenu={(e) =>
            clipboardMenu.handleContentContextMenu(
              e,
              sectionId,
              itemId,
              itemType,
            )
          }
        >
          <div className={clsx(styles.borderAccent, "theme-border-accent")} />
          <div
            className={clsx(styles.editSelectionOverlay, "theme-edit-overlay")}
          />

          <div className={styles.content}>
            <div
              className={clsx(
                styles.dragHandleTop,
                (isHovered || isDragOverlayComponent) && styles.cardHover,
              )}
              {...attributes}
              {...listeners}
              title={`Arrastar ${itemType === "question" ? "questão" : "item"}`}
              aria-label={`Arrastar ${itemType === "question" ? "questão" : "item"}`}
            >
              <LuGripHorizontal size={dragIconSize} color="currentColor" />
            </div>
            {children}
          </div>

          {isSelected && (
            <BuilderItemFooterActions
              sectionId={sectionId}
              itemId={itemId}
              itemType={itemType}
              questionType={questionType}
              isCollapsed={isCollapsed}
              showRequiredButton={showRequiredButton}
              isRequired={isRequired}
              availableFeatures={availableFeatures}
              activeFeatures={activeFeatures}
              onToggleCollapse={handleToggleCollapse}
              onDuplicate={handleDuplicate}
              onDelete={handleDelete}
              onToggleRequired={onToggleRequired}
              onToggleFeature={onToggleFeature}
              themeColor={themeColor}
            />
          )}
        </motion.div>
      )}
    </div>
  );
};
export default BuilderContentItemBaseCard;
