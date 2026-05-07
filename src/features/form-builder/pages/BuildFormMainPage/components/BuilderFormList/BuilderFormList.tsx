import React, { useCallback, useMemo } from "react";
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
import { SelectedBuilderItem } from "@/shared/types/features/builder/form-builder-selection.types";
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

  // Posição do placeholder de drop quando arrastando do toolbox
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
                  layout
                  initial={false}
                  transition={{
                    layout: {
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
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
