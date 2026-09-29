import React, { useState, useEffect, useMemo, useRef } from "react";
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

const DEBUG = true;
const dbg = (...args: unknown[]) => {
  if (DEBUG) console.log("[Builder-DND][ContentGhost]", ...args);
};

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

  // IMPORTANTE: enquanto ESTE card está sendo arrastado, ele vira um
  // "ghost" (BuilderDropBackground) que ocupa o próprio lugar na lista — é
  // o que mostra a posição de destino. O ghost tem SEMPRE altura fixa
  // CONTENT_GHOST_HEIGHT (120px), de propósito: cards muito altos (pergunta
  // com grade/opções longas) tornam o drag difícil de controlar em telas
  // menores se o ghost mantiver a altura real do card.
  //
  // Isso JÁ foi tentado antes e revertido, porque a estratégia de ordenação
  // (createBuilderSortingStrategy) deslocava os OUTROS itens usando a altura
  // REAL medida pelo dnd-kit (activeNodeRect.height) — dessincronizada do
  // ghost fixo, sobrando/faltando espaço. Dessa vez `createBuilderSortingStrategy`
  // também usa CONTENT_GHOST_HEIGHT (e não a altura real) para deslocar os
  // vizinhos quando o item ativo é um content — os dois lados concordam no
  // mesmo valor, então não reabre aquele bug.
  //
  // Ainda medimos a altura REAL do próprio card (via ResizeObserver, sempre
  // que ele NÃO está em drag) — usada só para animar suavemente de volta ao
  // tamanho real quando o item é solto (ver `isSettling` abaixo).
  const cardMeasureRef = useRef<HTMLDivElement | null>(null);
  // Estado (não ref) de propósito: o wrapper de settling abaixo usa este
  // valor como alvo (`animate={{ height: ownHeight }}`) do spring do
  // Framer Motion. Se fosse ref, mudanças de altura DURANTE o settling (ex.
  // desselecionar o card e o footer sumir) não disparariam re-render, e o
  // spring continuaria animando pro alvo antigo (com footer) já capturado
  // no último render — exatamente o bug de "footer some mas altura fica
  // errada" que isso corrige. Como estado, o ResizeObserver atualiza o
  // valor, o wrapper re-renderiza com o novo alvo, e o Framer Motion
  // re-mira o spring suavemente a partir do valor atual interpolado.
  const [ownHeight, setOwnHeight] = useState<number>(CONTENT_GHOST_HEIGHT);
  const wasDraggingRef = useRef(isDragging);
  // true por um curto período logo após o drop, enquanto o card anima do
  // tamanho do ghost (120px) de volta ao tamanho real.
  const [isSettling, setIsSettling] = useState(false);

  useEffect(() => {
    if (isDragging || !cardMeasureRef.current) return;

    const node = cardMeasureRef.current;
    const updateHeight = () => {
      const height = node.offsetHeight;
      if (height > 0) {
        dbg("Altura própria medida:", { id, height });
        setOwnHeight((prev) => (prev === height ? prev : height));
      }
    };

    updateHeight();
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(node);
    return () => resizeObserver.disconnect();
  }, [isDragging, id]);

  useEffect(() => {
    const wasDragging = wasDraggingRef.current;
    wasDraggingRef.current = isDragging;

    if (isDragging) {
      dbg("Card virou ghost (isDragging=true):", {
        id,
        ghostHeight: CONTENT_GHOST_HEIGHT,
      });
      setIsSettling(false);
      return;
    }

    if (wasDragging) {
      dbg("Card foi solto - animando de volta ao tamanho real:", {
        id,
        targetHeight: ownHeight,
      });
      setIsSettling(true);
    }
  }, [isDragging, id, ownHeight]);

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
      ref={cardMeasureRef}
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
              onToggleFeature={onToggleFeature}
              themeColor={themeColor}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  // RENDERIZAÇÃO CONDICIONAL:
  // - Durante o drag: renderiza só o BuilderDropBackground, com altura fixa
  //   CONTENT_GHOST_HEIGHT (ver comentário acima).
  // - Logo após o drop (isSettling): renderiza o card real dentro de um
  //   wrapper cuja altura anima de CONTENT_GHOST_HEIGHT até a altura real
  //   medida (ownHeight) — é o "retorna ao tamanho original com
  //   suavidade". `overflow: hidden` fica só nesse wrapper transitório, pra
  //   não recortar popovers/menus do card fora desse momento.
  // - Fora de drag/settle: card real, sem nenhum wrapper extra (idêntico ao
  //   comportamento de antes dessa mudança).
  return (
    <div
      ref={setNodeRef}
      style={style}
      data-builder-item-id={dataItemId}
      data-builder-item-type={dataItemType}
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
      ) : isSettling ? (
        <motion.div
          style={{ overflow: "hidden" }}
          initial={{ height: CONTENT_GHOST_HEIGHT }}
          animate={{ height: ownHeight }}
          // Damping ratio ~1.15 — assenta suave, sem passar do alvo e
          // "quicar" de volta (era subamortecida, ratio ~0.9).
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 36,
            mass: 0.8,
          }}
          onAnimationComplete={() => setIsSettling(false)}
        >
          {realCard}
        </motion.div>
      ) : (
        realCard
      )}
    </div>
  );
};
export default BuilderContentItemBaseCard;
