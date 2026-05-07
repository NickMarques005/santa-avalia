import React, { useEffect, useRef } from "react";
import clsx from "clsx";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import styles from "./BuilderCanvas.module.scss";
import FormTitleCard from "@/features/form-builder/pages/BuildFormMainPage/components/cards/FormTitleCard";
import { BuilderCanvasProps } from "./types";
import EmptyCanvasFallback from "../fallback/EmptyCanvasFallback";
import { useFormBuilderCollapse } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import { createBuilderScrollContainerAttributes } from "@/features/form-builder/helpers/builder/builderDataAttributes.helper";
import { useBuilderClipboardMenu } from "@/features/form-builder/contexts/BuilderClipboardMenuContext";
import { useBuilderFormActions } from "@/features/form-builder/contexts/BuilderFormActionsContext";
import { useBuilderDnd } from "@/features/form-builder/contexts/BuilderDndContext";
import AddSectionButton from "../AddSectionButton";
import BuilderFormList from "../BuilderFormList";
import useScrollToTop from "@/shared/hooks/ui/scroll/useScrollToTop";
import DropTrashCan from "../../../../components/drop/DropTrashCan";

const BuilderCanvas: React.FC<BuilderCanvasProps> = ({
  themeColor = "blue",
}) => {
  // Ref para o container de scroll
  const canvasRef = useRef<HTMLDivElement>(null);

  // Store
  const header = useFormBuilderStore((s) => s.formData?.header);
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const updateHeaderTitle = useFormBuilderStore((s) => s.updateHeaderTitle);
  const updateHeaderDescription = useFormBuilderStore(
    (s) => s.updateHeaderDescription,
  );

  // Contexts
  const { addNewSection, addNewSectionToEnd } = useBuilderFormActions();

  const { cleanupContent, cleanupSections } = useFormBuilderCollapse();
  const clipboardMenu = useBuilderClipboardMenu();
  const { setCanvasRef, isDraggingFromToolbox } = useBuilderDnd();

  const scrollContainerAttrs = createBuilderScrollContainerAttributes();

  // Registra a ref do canvas no contexto DND
  useEffect(() => {
    if (canvasRef.current) {
      setCanvasRef(canvasRef);
    }
  }, [setCanvasRef]);

  // Scroll para o topo quando o componente monta
  useScrollToTop({
    dependencies: [],
    elementRef: canvasRef,
    behavior: "auto",
    delay: 0,
    enabled: true,
    topOffset: 0,
  });

  // Cleanup de estados de collapse
  useEffect(() => {
    const allContentIds = sections.flatMap((s) => s.content.map((c) => c.id));
    const allSectionIds = sections.map((s) => s.id);

    cleanupContent(allContentIds);
    cleanupSections(allSectionIds);
  }, [sections, cleanupContent, cleanupSections]);

  return (
    <>
      <div
        ref={canvasRef}
        className={clsx(styles.canvas, "theme-canvas-bg")}
        onContextMenu={clipboardMenu.handleCanvasContextMenu}
        {...scrollContainerAttrs}
      >
        {sections.length === 0 ? (
          <EmptyCanvasFallback
            themeColor={themeColor}
            onAddSection={addNewSection}
          />
        ) : (
          <div className={styles.sectionListWrapper}>
            <FormTitleCard
              title={header?.title}
              description={header?.description}
              bannerUrl={header?.bannerUrl}
              imageReferenceUrl={header?.imageReferenceUrl}
              onTitleChange={updateHeaderTitle}
              onDescriptionChange={updateHeaderDescription}
              theme={themeColor}
            />

            {/* Lista completa de seções e conteúdos do construtor*/}
            <BuilderFormList themeColor={themeColor} />

            <AddSectionButton onClick={addNewSectionToEnd} />
          </div>
        )}
      </div>

      {/* Lixeira para cancelar drag de toolbox */}
      <DropTrashCan isVisible={isDraggingFromToolbox} themeColor={themeColor} />
    </>
  );
};

export default BuilderCanvas;
