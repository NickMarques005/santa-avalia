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
import { useBuilderMarqueeSelection } from "@/features/form-builder/hooks/builder-selection/useBuilderMarqueeSelection";
import { useIsTouchMobileDevice } from "@/shared/hooks/ui/useIsTouchMobileDevice";
import MarqueeSelectionBox from "@/shared/components/utility/selection/MarqueeSelectionBox";
import BuilderFloatingSaveBadge from "../BuilderFloatingSaveBadge";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import RemoteDragStackOverlay from "../../../../components/collaboration/RemoteDragStackOverlay";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";
import FormStructureLockedBanner from "../FormStructureLockedBanner";
import PresentationFormSyncBanner from "../PresentationFormSyncBanner";
import { FormRevisionBanner } from "../FormRevision";
import { useIsFormStructureLocked } from "../../../../hooks/useIsFormStructureLocked";

const BuilderCanvas: React.FC<BuilderCanvasProps> = ({
  themeColor = "blue",
  hasTools = true,
}) => {
  // Ref para o container de scroll
  const canvasRef = useRef<HTMLDivElement>(null);
  const { isLaptopDown } = useResponsive();

  // Store
  const header = useFormBuilderStore((s) => s.formData?.header);
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const updateHeaderTitle = useFormBuilderStore((s) => s.updateHeaderTitle);
  const updateHeaderDescription = useFormBuilderStore(
    (s) => s.updateHeaderDescription,
  );
  const formId = useFormBuilderStore((s) => s.formData?.id ?? "");

  // Presença no cabeçalho do form: quem edita o título/descrição agora
  const { entriesByObject, setFocusedItem, releaseFocusedItem } = useFormBuilderYjs();
  const headerEntries = entriesByObject.get(formId) ?? [];
  // Trocar de título para descrição faz o blur do título chegar DEPOIS do foco na descrição: soltar só o próprio
  // campo evita apagar o foco novo (avatar sumindo/piscando para os outros).
  const headerFocusHandler = (field: "title" | "description") => (isFocused: boolean) => {
    const item = { type: "form-header", id: formId, field } as const;
    if (isFocused) setFocusedItem(item);
    else releaseFocusedItem(item);
  };

  // Contexts
  const { addNewSection, addNewSectionToEnd } = useBuilderFormActions();

  const { cleanupContent, cleanupSections } = useFormBuilderCollapse();
  const clipboardMenu = useBuilderClipboardMenu();
  const { setCanvasRef, isDraggingFromToolbox } = useBuilderDnd();
  // Em touch, o marquee selection (arrastar pra selecionar por retângulo)
  // confunde com o gesto de scroll - fica desativado, e a seleção múltipla
  // mobile passa só pelo long press (ver useMobileEditSelectionGesture).
  const isMobileDevice = useIsTouchMobileDevice();
  // Form publicado/arquivado: estrutura congelada (só leitura) — sem seleção por retângulo nem menu de
  // clipboard, e o conteúdo fica `inert` (abaixo).
  const isLocked = useIsFormStructureLocked();
  const { rect: marqueeRect } = useBuilderMarqueeSelection(canvasRef, {
    disabled: isMobileDevice || isLocked,
  });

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

  const formContent = (
    <>
      <FormTitleCard
        title={header?.title}
        description={header?.description}
        bannerUrl={header?.bannerUrl}
        imageReferenceUrl={header?.imageReferenceUrl}
        onTitleChange={updateHeaderTitle}
        onDescriptionChange={updateHeaderDescription}
        editors={headerEntries.filter((entry) => entry.field === "title" || entry.field === "description")}
        onTitleFocusChange={headerFocusHandler("title")}
        onDescriptionFocusChange={headerFocusHandler("description")}
        theme={themeColor}
      />

      {/* Lista completa de seções e conteúdos do construtor*/}
      <BuilderFormList themeColor={themeColor} />

      <AddSectionButton onClick={addNewSectionToEnd} />
    </>
  );

  return (
    <>
      <div
        ref={canvasRef}
        className={clsx(styles.canvas, hasTools && styles.withTools, "theme-canvas-bg")}
        onContextMenu={(e) => {
          // Mesmo motivo dos cards (BuilderContentItemBaseCard/
          // BuilderSectionCard): em touch, o menu de contexto flutuante
          // (área vazia do canvas) funciona mal em telas pequenas.
          if (isMobileDevice) {
            e.preventDefault();
            return;
          }
          if (isLocked) return;
          clipboardMenu.handleCanvasContextMenu(e);
        }}
        {...scrollContainerAttrs}
      >
        {sections.length === 0 ? (
          <EmptyCanvasFallback
            themeColor={themeColor}
            onAddSection={addNewSection}
          />
        ) : (
          <div
            className={clsx(
              styles.sectionListWrapper,
              hasTools && styles.withTools,
            )}
          >
            {/* Form da biblioteca com cópias desatualizadas em apresentações (só type "single"). */}
            <PresentationFormSyncBanner />
            {isLocked ? (
              <>
                <FormStructureLockedBanner />
                {/* `inert` no conteúdo (não no `.canvas`, que é o container de scroll): bloqueia clique,
                    foco e teclado, mas a rolagem do canvas continua funcionando. */}
                <div className={styles.lockedContent} inert>
                  {formContent}
                </div>
              </>
            ) : (
              <>
                {/* Revisão aberta (form publicado editado durante o evento): avisa que é um rascunho + publicar/descartar. */}
                <FormRevisionBanner />
                {formContent}
              </>
            )}
          </div>
        )}

        <MarqueeSelectionBox rect={marqueeRect} themeColor={themeColor} />

        {/* Stack de drag remoto — indicador de "outro usuário está
            arrastando isto agora", perto do cursor de quem arrasta. Montado
            AQUI DENTRO (não no nível da página) de propósito: precisa ser
            filho deste mesmo container com scroll pra ficar preso/recortado
            nos limites do canvas (`overflow-y: auto`), em vez de sobrepor
            header/toolbar/toolbox como um portal fixed faria. */}
        <RemoteDragStackOverlay />
      </div>

      {/* Lixeira para cancelar drag de toolbox */}
      <DropTrashCan isVisible={isDraggingFromToolbox} themeColor={themeColor} />

      {/* Badge flutuante de status de salvamento — telas <= laptop, onde não
      há espaço no header para o badge inline (ver FormBuilderWorkspaceHeader) */}
      {isLaptopDown && <BuilderFloatingSaveBadge />}
    </>
  );
};

export default BuilderCanvas;
