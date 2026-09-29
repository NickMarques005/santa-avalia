import React, { useCallback, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./BuilderFormList.module.scss";
import BuilderSectionCard from "../cards/BuilderSectionCard";
import BuilderContentCard from "../cards/BuilderContentCard/BuilderContentCard";
import BuilderSectionFooterCard from "../cards/BuilderSectionFooterCard";
import ToolboxDropPlaceholder from "../../../../components/drop/ToolboxDropPlaceholder";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useFormBuilderSelection } from "@/features/form-builder/contexts/FormBuilderSelectionContext";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";
import { useBuilderFormMapping } from "@/features/form-builder/contexts/BuilderFormMappingContext";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";
import { SelectedBuilderItem } from "@/features/form-builder/types/form-builder-selection.types";
import { BuilderFormListProps } from "./types";
import { useBuilderSectionPreview } from "../../hooks/useBuilderSectionPreview";
import { parseBuilderDragId } from "@/features/form-builder/helpers/builder/builderDnd.helpers";
import EmptySectionContainer from "../cards/_pieces/EmptySectionContainer";

/**
 * Componente que renderiza a lista de seções e conteúdos do form builder
 */
const BuilderFormList: React.FC<BuilderFormListProps> = ({
  themeColor = "blue",
}) => {
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const { selectedItem, selectItem, clearSelection } =
    useFormBuilderSelection();
  const { isSectionCollapsed } = useFormBuilderCollapse();
  const {
    isDraggingFromToolbox,
    isDraggingAnySection,
    isDraggingContent,
    overId,
    overData,
    dropOverlayHeight,
    //activeItem,
  } = useBuilderDnd();
  const { allMappedBuilderItems } = useBuilderFormMapping();
  const getSectionNumberPreview = useBuilderSectionPreview(sections);

  // Detecta mudança ESTRUTURAL na lista de seções (seção adicionada,
  // removida, duplicada ou reordenada) pra suprimir, só no render em que
  // isso acontece, a animação `layout` dos cards de conteúdo abaixo (ver
  // `renderItem`). Sem isso, remover/duplicar/reordenar uma seção early na
  // lista desloca a posição de TODO conteúdo das seções seguintes — o
  // Framer Motion detecta essa mudança de posição (mesmo sem nenhuma prop
  // do próprio conteúdo ter mudado) e anima cada card individualmente via
  // spring (~300-500ms), o que aparenta uma "travadinha" com o conteúdo
  // "alcançando" a seção (que já está na posição certa, sem esse `layout`).
  // Content reordenado DENTRO da mesma seção, ou um card que muda de altura
  // (ex. seleção/footer), ainda anima normalmente nos renders seguintes.
  const sectionsStructureKey = sections.map((s) => s.id).join("|");
  const prevSectionsStructureKeyRef = useRef(sectionsStructureKey);
  const sectionsStructureJustChanged =
    prevSectionsStructureKeyRef.current !== sectionsStructureKey;
  prevSectionsStructureKeyRef.current = sectionsStructureKey;

  // Context actions
  const {
    duplicateSection,
    deleteSection,
    updateSectionEndAction,
    getSectionEndAction,
  } = useBuilderFormActions();

  // section sofrendo dragging
  /*
    const draggingSectionId = useMemo(() => {
        if (activeItem?.type === "section") {
            return activeItem.sectionId || activeItem.id;
        }
        return null;
    }, [activeItem]);*/

  const getSectionForItem = useCallback(
    (item: (typeof allMappedBuilderItems)[number]) => {
      return sections.find((s) => s.id === item.sectionId);
    },
    [sections],
  );

  const getContentForItem = useCallback(
    (item: (typeof allMappedBuilderItems)[number]) => {
      if (item.type !== "content" || !item.contentId) return null;
      const section = getSectionForItem(item);
      return section?.content.find((c) => c.id === item.contentId) || null;
    },
    [getSectionForItem],
  );

  // Posição do placeholder de drop quando arrastando do toolbox.
  //
  // IMPORTANTE: esse box (BuilderFormList insere um <div> real no fluxo do
  // documento) só pode ser usado para itens da toolbox, que NÃO fazem parte
  // do SortableContext/allBuilderItemIds. Para content items já existentes
  // no builder, o próprio card participa do SortableContext e já tem seu
  // reposicionamento comunicado pelo deslocamento animado via transform (ver
  // builderSortingStrategy.helpers.ts) — inserir esse box TAMBÉM nesse caso
  // faz dois sistemas de layout tentarem abrir espaço para o mesmo drop ao
  // mesmo tempo: o box altera a altura real do fluxo, o que muda os rects
  // medidos pelo dnd-kit, o que pode mudar o `over` detectado, o que
  // adiciona/remove o box de novo — um loop de re-render que já chegou a
  // estourar "Maximum update depth exceeded". Por isso isDraggingContent NÃO
  // participa aqui.
  const placeholderPosition = useMemo(() => {
    if (!isDraggingFromToolbox || !overId) return null;

    const parsed = parseBuilderDragId(overId);
    const isAppendAfter = overData?.appendAfter === true;

    if (parsed?.type === "content" && isAppendAfter) {
      return { type: "after" as const, contentId: parsed.contentId };
    }

    if (parsed?.type === "content") {
      return { type: "before" as const, contentId: parsed.contentId };
    }

    if (parsed?.type === "section-empty") {
      return { type: "empty" as const, sectionId: parsed.sectionId };
    }

    return null;
  }, [isDraggingFromToolbox, overId, overData]);

  // Renderiza um item do builder (seção, conteúdo ou footer)
  const renderItem = useCallback(
    (item: (typeof allMappedBuilderItems)[number]) => {
      const section = getSectionForItem(item);
      if (!section) return null;

      const sectionIndex = sections.findIndex((s) => s.id === section.id);
      const isLastSection = sectionIndex === sections.length - 1;
      const sectionNumberPreview = getSectionNumberPreview(
        section.id,
        sectionIndex,
      );
      const sectionCollapsed =
        isDraggingAnySection || isSectionCollapsed(section.id);
      const placeholderHeight = dropOverlayHeight || 120;

      // SECTION HEADER
      if (item.type === "section") {
        return (
          <React.Fragment key={item.id}>
            <BuilderSectionCard
              id={item.id}
              sectionId={section.id}
              title={section.title}
              sectionNumber={sectionNumberPreview}
              totalSections={sections.length}
              contentIds={section.content.map((c) => c.id)}
              onDuplicate={duplicateSection}
              onDelete={deleteSection}
              theme={themeColor}
              isCollapsed={sectionCollapsed}
            />
          </React.Fragment>
        );
      }

      // SECTION EMPTY
      if (item.type === "section-empty") {
        return (
          <React.Fragment key={item.id}>
            {!sectionCollapsed && (
              <EmptySectionContainer
                sectionId={section.id}
                themeColor={themeColor}
                isDraggingToolbox={isDraggingFromToolbox}
                isDraggingContent={isDraggingContent}
              />
            )}
          </React.Fragment>
        );
      }

      // SECTION FOOTER
      if (item.type === "section-footer") {
        // Footers não são renderizados durante dragging de seções
        if (isDraggingAnySection) {
          return null;
        }

        return (
          <React.Fragment key={item.id}>
            <BuilderSectionFooterCard
              id={item.id}
              sectionId={section.id}
              sectionNumber={sectionIndex + 1}
              isLastSection={isLastSection}
              endAction={getSectionEndAction(section.id)}
              onEndActionChange={updateSectionEndAction}
              themeColor={themeColor}
            />
          </React.Fragment>
        );
      }

      // CONTENT CARD
      if (item.type === "content" && item.contentId) {
        const content = getContentForItem(item);
        if (!content) return null;

        const isSelected =
          selectedItem?.type === content.type &&
          selectedItem?.id === content.id;

        const contentItemSelection: SelectedBuilderItem = {
          type: content.type,
          id: content.id,
          sectionId: section.id,
        };

        const showPlaceholderBefore =
          placeholderPosition?.type === "before" &&
          placeholderPosition.contentId === content.id;

        const showPlaceholderAfter =
          placeholderPosition?.type === "after" &&
          placeholderPosition.contentId === content.id;

        return (
          <React.Fragment key={item.id}>
            {!sectionCollapsed && (
              <>
                {showPlaceholderBefore && (
                  <div
                    style={{ height: placeholderHeight, position: "relative" }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                      }}
                    >
                      <AnimatePresence>
                        <ToolboxDropPlaceholder
                          themeColor={themeColor}
                          height={placeholderHeight}
                          label="Solte para adicionar aqui"
                        />
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                <motion.div
                  // Durante um drag de CONTENT, o card ativo colapsa pra um
                  // ghost de altura fixa (ver BuilderContentItemBaseCard),
                  // o que causa um reflow REAL no documento — cada content
                  // wrapper abaixo dele muda de posição de verdade, não só
                  // visualmente. Com `layout` ativo, o Framer Motion detecta
                  // essa mudança de posição e aplica SUA PRÓPRIA transform
                  // compensatória (FLIP), competindo com a transform que o
                  // dnd-kit já aplica via createBuilderSortingStrategy (que
                  // já contabiliza esse mesmo reflow) — as duas transforms
                  // somadas produziam a posição/colisão erradas ao arrastar
                  // para outra seção. Desligamos o `layout` só durante o
                  // drag de content; o dnd-kit sozinho já cuida de tudo
                  // nesse momento.
                  //
                  // Também desligado no render em que a lista de SEÇÕES muda
                  // de estrutura (add/remove/duplicate/reorder) — ver
                  // `sectionsStructureJustChanged` acima.
                  layout={!isDraggingContent && !sectionsStructureJustChanged}
                  initial={false}
                  // Damping ratio ~1.15 (levemente superamortecido) — assenta
                  // suave na posição nova, sem o bounce perceptível de uma
                  // spring subamortecida (era ratio ~0.84).
                  transition={{
                    layout: {
                      type: "spring",
                      stiffness: 300,
                      damping: 35,
                      mass: 0.8,
                    },
                    duration: 0.3,
                  }}
                >
                  <BuilderContentCard
                    sectionId={section.id}
                    content={content}
                    isSelected={isSelected}
                    onSelect={() => selectItem(contentItemSelection)}
                    onClearSelection={clearSelection}
                    themeColor={themeColor}
                  />
                </motion.div>

                {showPlaceholderAfter && (
                  <div
                    style={{ height: placeholderHeight, position: "relative" }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                      }}
                    >
                      <AnimatePresence>
                        <ToolboxDropPlaceholder
                          themeColor={themeColor}
                          height={placeholderHeight}
                          label="Solte para adicionar no final da seção"
                        />
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </>
            )}
          </React.Fragment>
        );
      }

      return null;
    },
    [
      themeColor,
      sections,
      selectedItem,
      selectItem,
      clearSelection,
      isDraggingAnySection,
      isDraggingFromToolbox,
      isDraggingContent,
      sectionsStructureJustChanged,
      dropOverlayHeight,
      getSectionForItem,
      getContentForItem,
      isSectionCollapsed,
      getSectionNumberPreview,
      placeholderPosition,
      duplicateSection,
      deleteSection,
      getSectionEndAction,
      updateSectionEndAction,
    ],
  );

  return (
    <div className={styles.formList}>
      {allMappedBuilderItems.map((item) => renderItem(item))}
    </div>
  );
};

export default BuilderFormList;
