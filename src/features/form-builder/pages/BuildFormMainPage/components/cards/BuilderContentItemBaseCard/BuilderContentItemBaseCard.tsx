import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import styles from "./BuilderContentItemBaseCard.module.scss";
import { useSortableItem } from "@/shared/hooks/ui/useSortableItem";
import { useIsTouchMobileDevice } from "@/shared/hooks/ui/useIsTouchMobileDevice";
import { useMobileEditSelectionGesture } from "@/features/form-builder/hooks/builder-selection/useMobileEditSelectionGesture";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { BuilderContentItemBaseCardProps } from "./types";
import BuilderItemFooterActions from "../_pieces/BuilderItemFooterActions";
import { FormContentFeature } from "@/features/form/types/form-feature.types";
import { useBuilderClipboardMenu } from "@/features/form-builder/contexts/BuilderClipboardMenuContext";
import { useFormBuilderClipboard } from "@/features/form-builder/contexts/FormBuilderClipboardContext";
import BuilderDropBackground from "../../../../../components/drop/BuilderDropBackground";
import { LuGripHorizontal } from "react-icons/lu";
import { CONTENT_GHOST_HEIGHT } from "@/features/form-builder/types/builder-drag.types";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";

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
  const isMobileDevice = useIsTouchMobileDevice();
  const { isContentCollapsed, toggleContentCollapse } =
    useFormBuilderCollapse();

  const isCollapsed = isContentCollapsed(itemId);
  const clipboardMenu = useBuilderClipboardMenu();
  const { isItemBeingCut } = useFormBuilderClipboard();
  const { overId } = useBuilderDnd();

  const isBeingCut = isItemBeingCut(itemId);
  const { attributes, listeners, setNodeRef, style, isDragging } =
    useSortableItem({
      id,
      axis: "y",
      disabled: isDragOverlayComponent,
    });

  // Awareness (Yjs) cobre os 4 tipos de card do canvas (question, image,
  // title-description e section) — schema estendido na Fase 3 (ver
  // `progress/PLANO-fase3-form-builder.md`). `itemType` já é um
  // `FormBuilderTargetType` válido pros 3 tipos tratados aqui (section usa
  // seu próprio wiring em `BuilderSectionCard`).
  const { entriesByObject: awarenessEntries, setFocusedItem, remoteDragging } =
    useFormBuilderYjs();
  const presenceEntries = awarenessEntries.get(itemId) ?? [];
  useEffect(() => {
    setFocusedItem(isSelected ? { type: itemType, id: itemId } : undefined);
  }, [isSelected, itemType, itemId, setFocusedItem]);

  // Dimming remoto: alguém mais está arrastando este item agora — seja
  // diretamente (drag do próprio item) ou porque a SEÇÃO inteira dele está
  // sendo arrastada (feature nova da Fase 3 — indicador visual, nunca
  // lock, mesma filosofia do RDN).
  const isBeingDraggedRemotely = remoteDragging.some(
    (state) =>
      state.dragging?.items.some((previewItem) => previewItem.id === itemId) ||
      state.dragging?.sectionId === sectionId,
  );

  // Quando o alvo atual do drag é uma seção VAZIA, o EmptySectionContainer
  // já mostra sua própria reação de UI ("Solte aqui") sinalizando o drop —
  // manter o ghost (BuilderDropBackground) visível na posição original
  // vira ruído redundante. O espaço (CONTENT_GHOST_HEIGHT) continua
  // reservado do mesmo jeito (ver createBuilderSortingStrategy) — só a
  // decoração visual do ghost some.
  const isOverEmptySection = !!overId?.startsWith("section-empty:");

  // Enquanto ESTE card é arrastado, vira um ghost de altura fixa
  // CONTENT_GHOST_HEIGHT (cards altos ficam difíceis de arrastar); a
  // createBuilderSortingStrategy usa o mesmo valor pra deslocar os vizinhos.
  // O wrapper do render fica sempre montado: trava a altura no ghost durante o
  // drag e, no drop, anima de volta até "auto" — e fica em "auto", então
  // expandir/recolher depois do drop continua mudando a altura do card.
  const [isResizing, setIsResizing] = useState(false);

  useEffect(() => {
    if (isMobileDevice) setIsHovered(true);
  }, [isMobileDevice]);

  // Seleção múltipla via toque e segure (equivalente mobile do Ctrl+click):
  // marquee selection e clique com modificador não existem em touch, então
  // aqui replicamos o "toggle" do Ctrl+click - o long press entra no modo
  // de seleção múltipla selecionando este item, e enquanto houver algum item
  // em edit selection, um toque simples em qualquer card alterna a seleção
  // dele em vez de substituir a UI selection normal. Lógica compartilhada
  // com BuilderSectionCard via useMobileEditSelectionGesture.
  const editSelectionItem = useMemo<SelectedBuilderItem>(
    () => ({ id: itemId, type: itemType, sectionId }),
    [itemId, itemType, sectionId],
  );

  const {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onTouchCancel,
    isTouchActive,
    handleEditSelectionClick,
  } = useMobileEditSelectionGesture({
    item: editSelectionItem,
    isMobileDevice,
  });

  const handleClick = (e: React.MouseEvent) => {
    if (handleEditSelectionClick(e)) return;

    if (onEditSelect) {
      onEditSelect(e);
    } else {
      onSelect?.();
    }
  };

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

  const realCard = (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.98,
      }}
      animate={{
        opacity: isBeingCut ? 0.5 : isBeingDraggedRemotely ? 0.5 : 1,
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
        // Sem overshoot de propósito — era `[0.34, 1.56, 0.64, 1]` (curva
        // "back-out", ultrapassa 1 antes de assentar), o que dava um bounce
        // bem chamativo toda vez que o card entra/sai (seleção, montagem
        // depois de settling, etc). `easeOut` simples cresce só até 1, sem
        // ultrapassar.
        scale: {
          duration: 0.25,
          ease: "easeOut",
        },
        // Damping ratio ~1.1 (levemente superamortecido) — assenta suave,
        // sem o "solavanco" de springs subamortecidas (ratio < 1).
        layout: {
          type: "spring",
          stiffness: 300,
          damping: 34,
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
        isBeingDraggedRemotely && styles.remoteDragging,
        className,
      )}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchCancel}
      onContextMenu={(e) => {
        // Em touch, o menu de contexto flutuante (posicionado no ponto do
        // toque) funciona mal em telas pequenas - a seleção múltipla mobile
        // já é tratada pelo long press acima e suas ações pela
        // BuilderMobileSelectionToolbar dedicada, então aqui só suprimimos o
        // contextmenu nativo do navegador. isTouchActive() é a fonte
        // síncrona (não depende de isMobileDevice já ter assentado) - o
        // contextmenu de long press pode disparar antes do touchend.
        if (isMobileDevice || isTouchActive()) {
          e.preventDefault();
          return;
        }
        clipboardMenu.handleContentContextMenu(e, sectionId, itemId, itemType);
      }}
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
        {presenceEntries.length > 0 && (
          <ObjectPresenceBadge
            entries={presenceEntries}
            className={styles.presenceBadge}
            labelRenderer={(entry) => `${entry.actor.name} está editando`}
          />
        )}
        {children}
      </div>

      <AnimatePresence initial={false}>
        {isSelected && (
          <motion.div
            key="footer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            // Tween (não spring) de propósito — é exatamente o "abre e
            // fecha suave" pedido: uma desaceleração simples, sem nenhum
            // overshoot/bounce, pro footer aparecer/sumir na seleção.
            transition={{ duration: 0.22, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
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
              // O rodapé só devolve features de availableFeatures (TFeature).
              onToggleFeature={onToggleFeature as ((feature: FormContentFeature) => void) | undefined}
              themeColor={themeColor}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-builder-item-id={dataItemId}
      data-builder-item-type={dataItemType}
    >
      <motion.div
        initial={false}
        animate={{ height: isDragging ? CONTENT_GHOST_HEIGHT : "auto" }}
        transition={
          isDragging
            ? { duration: 0 }
            : { type: "spring", stiffness: 300, damping: 36, mass: 0.8 }
        }
        onAnimationStart={() => setIsResizing(true)}
        onAnimationComplete={() => setIsResizing(false)}
        // Só recorta durante o drag/animação, pra não cortar popovers/menus do card.
        style={{ overflow: isDragging || isResizing ? "hidden" : undefined }}
      >
        {isDragging ? (
          isOverEmptySection ? (
            <div style={{ height: CONTENT_GHOST_HEIGHT }} />
          ) : (
            <BuilderDropBackground
              themeColor={themeColor}
              minHeight={CONTENT_GHOST_HEIGHT}
            />
          )
        ) : (
          realCard
        )}
      </motion.div>
    </div>
  );
};
export default BuilderContentItemBaseCard;
