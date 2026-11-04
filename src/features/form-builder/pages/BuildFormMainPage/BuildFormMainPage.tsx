import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./BuildFormMainPage.module.scss";
import ToolboxSidebar from "./components/field-toolbox/ToolboxSidebar";
import ToolboxTopBar from "./components/field-toolbox/ToolboxTopBar";
import BuilderMobileSelectionToolbar from "./components/field-toolbox/BuilderMobileSelectionToolbar";
import BuilderCanvas from "./components/BuilderCanvas";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import useAvailableSpace from "@/shared/hooks/ui/useAvailableSpace";
import { useFormBuilderTheme } from "../../contexts/FormBuilderThemeContext";
import FormActionToolbar from "./components/FormActionToolbar";
import { useFormDropFieldBehavior } from "./hooks/useFormDropFieldBehavior";
import { useFormBuilderSelection } from "../../contexts/FormBuilderSelectionContext";
import { useFormBuilderEditSelection } from "../../contexts/FormBuilderEditSelectionContext";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useQuestionToolboxSidebarBehavior } from "./hooks/useQuestionToolboxSidebar";
import { useToolboxAdaptiveBehavior } from "./hooks/useToolboxAdaptiveBehavior";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import BuilderClipboardMenu from "../../components/BuilderClipboardMenu";
import clsx from "clsx";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { BuilderDndProvider } from "../../contexts/BuilderDndContext";
import { useBuilderInitializeUnsavedData } from "../../hooks/saving/useBuilderInitializeUnsavedData";
import { usePendingGoogleFormImport } from "../../hooks/import-questions/usePendingGoogleFormImport";
import BuilderSearchInputBar from "../../components/BuilderSearchInputBar";
import {
  TbLayoutSidebarLeftCollapse,
  TbLayoutSidebarLeftExpand,
} from "react-icons/tb";
import { LuPlus } from "react-icons/lu";
import { useIsTouchMobileDevice } from "@/shared/hooks/ui/useIsTouchMobileDevice";
import { useIsFormStructureLocked } from "../../hooks/useIsFormStructureLocked";

// Animação de entrada/saída compartilhada pelas duas barras que ocupam o
// mesmo espaço no topo em mobile (ToolboxTopBar / BuilderMobileSelectionToolbar)
const topBarSwapVariants = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const BuildFormMainPage: React.FC = () => {
  const { isTabletSmallDown, isMobileLargeDown } = useResponsive(); // Responsividade

  // Comportameto do sidebar de toolbox de perguntas
  const toolboxSidebar = useQuestionToolboxSidebarBehavior({
    initialCollapsed: true,
    initialOpen: false,
  });

  // Form publicado/arquivado: estrutura congelada — sem toolbox de campos (nada a arrastar/adicionar) nem
  // menu de clipboard; o canvas fica somente leitura (ver BuilderCanvas / FormStructureLockedBanner).
  const isLocked = useIsFormStructureLocked();

  // Comportamento adaptativo do toolbox
  const { shouldShowSidebar: adaptiveShowSidebar, shouldShowTopBar: adaptiveShowTopBar } =
    useToolboxAdaptiveBehavior();
  const shouldShowSidebar = adaptiveShowSidebar && !isLocked;
  const shouldShowTopBar = adaptiveShowTopBar && !isLocked;

  // O toolsContainer só existe quando há algo nele: toggles do toolbox (somem com a estrutura congelada) ou a
  // barra de ações desktop (em tablet pequeno/mobile ela vai para o rodapé). O canvas só reserva espaço no topo
  // para ele quando existe.
  const hasTools = shouldShowSidebar || shouldShowTopBar || !isTabletSmallDown;

  const { theme } = useFormBuilderTheme(); // Tema atual do form builder
  const { handleDropField, handleAddFieldAfterSelection } =
    useFormDropFieldBehavior(); // Comportamento de drop/adição de campo na área de trabalho
  const { selectedItem } = useFormBuilderSelection(); // Item atualmente selecionado no canvas
  const { selectedItems: editSelectedItems, clearEditSelection } =
    useFormBuilderEditSelection(); // Seleção múltipla de edição (long press em mobile)
  const hasEditSelection = editSelectedItems.length > 0;
  const sections = useFormBuilderStore((s) => s.sections.sections); // Seções do formulário
  const isFormDirty = useFormBuilderStore((s) => s.ui.isDirty); // Verifica se o formulário está com alterações não salvas

  // Controle de visibilidade da ToolboxTopBar mobile - só aparece quando
  // aberta explicitamente (igual à ToolboxSidebar), nunca junto com a
  // BuilderMobileSelectionToolbar: as duas dividem o mesmo espaço no topo e
  // uma seleção ativa sempre desativa a toolbox (e abrir a toolbox cancela
  // uma seleção ativa - ver openToolboxTopBar).
  const [toolboxTopBarOpen, setToolboxTopBarOpen] = useState(false);

  useEffect(() => {
    if (hasEditSelection && toolboxTopBarOpen) {
      setToolboxTopBarOpen(false);
    }
  }, [hasEditSelection, toolboxTopBarOpen]);

  const openToolboxTopBar = () => {
    if (hasEditSelection) clearEditSelection();
    setToolboxTopBarOpen(true);
  };

  const closeToolboxTopBar = () => setToolboxTopBarOpen(false);

  // Detecção de touch device pra suprimir o BuilderClipboardMenu (menu de
  // contexto flutuante posicionado no toque) inteiramente em touch - em
  // mobile as ações passam só pela BuilderMobileSelectionToolbar dedicada.
  const isTouchModeActive = useIsTouchMobileDevice();

  // Inicializa rastreamento de dados não salvos
  useBuilderInitializeUnsavedData({
    isFormDirty,
  });

  // Importa as seções de um Google Form recém-selecionado, se o form foi
  // criado a partir da aba "Google Forms" do painel "Criar Novo Formulário"
  usePendingGoogleFormImport();

  const { height: availableHeight, targetRef: workspaceRef } =
    useAvailableSpace({
      observeResize: true,
      listenScroll: false,
    }); // Altura disponível para o workspace

  // Função para adicionar campo via mobile (top bar) - insere logo após o
  // item selecionado no canvas (ou no final da última seção, sem seleção)
  const handleAddFieldMobile = (fieldType: FormQuestionType) => {
    handleAddFieldAfterSelection(fieldType, selectedItem);
  };

  return (
    // Provider de drag and drop
    <BuilderDndProvider
      sections={sections}
      onDropField={handleDropField}
      theme={theme.color}
    >
      {/* Workspace do form builder */}
      <div
        className={clsx(styles.workspace, theme && `theme-${theme.color}`)}
        ref={workspaceRef as React.RefObject<HTMLDivElement>}
      >
        {shouldShowSidebar && (
          // Sidebar da barra de ferramentas (barra lateral de campos de perguntas)
          <div className={styles.toolboxWrapper}>
            <AnimatePresence>
              {toolboxSidebar.isOpen && (
                <ToolboxSidebar
                  collapsed={toolboxSidebar.collapsed}
                  onToggleCollapse={toolboxSidebar.toggleCollapse}
                  onClose={toolboxSidebar.close}
                />
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Menu de clipboard - menu de contexto flutuante posicionado no
            clique/toque. Em touch devices ele nunca é montado: funciona mal
            em telas pequenas, e a BuilderMobileSelectionToolbar cobre as
            mesmas ações lá. */}
        {!isTouchModeActive && !isLocked && <BuilderClipboardMenu />}

        <div
          className={styles.workspaceWrapper}
          style={{
            paddingLeft: shouldShowSidebar
              ? `${toolboxSidebar.getSidebarWidth()}px`
              : 0,
            height: availableHeight > 0 ? `${availableHeight}px` : 0,
          }}
        >
          {/* Barra de ferramentas no topo - mobile: ToolboxTopBar e
              BuilderMobileSelectionToolbar dividem o mesmo espaço e nunca
              aparecem juntas (seleção ativa sempre tem prioridade) */}
          {shouldShowTopBar && (
            <div className={styles.topBarWrapper}>
              <AnimatePresence mode="wait">
                {hasEditSelection ? (
                  <motion.div
                    key="selection-toolbar"
                    variants={topBarSwapVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.18, ease: "easeOut" }}
                  >
                    <BuilderMobileSelectionToolbar />
                  </motion.div>
                ) : (
                  toolboxTopBarOpen && (
                    <motion.div
                      key="toolbox-topbar"
                      variants={topBarSwapVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.18, ease: "easeOut" }}
                    >
                      <ToolboxTopBar
                        onAddField={handleAddFieldMobile}
                        onClose={closeToolboxTopBar}
                      />
                    </motion.div>
                  )
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Barra de ferramentas */}
          {hasTools && (
          <div className={styles.toolsContainer}>
            {shouldShowSidebar && (
              <div className={styles.toolboxToggleContainer}>
                <IconToggleButton
                  icon={
                    toolboxSidebar.isOpen
                      ? TbLayoutSidebarLeftCollapse
                      : TbLayoutSidebarLeftExpand
                  }
                  iconSize={20}
                  ariaLabel={
                    toolboxSidebar.isOpen
                      ? "Fechar painel de campos"
                      : "Abrir painel de campos"
                  }
                  active={toolboxSidebar.isOpen}
                  onClick={toolboxSidebar.toggle}
                  className={styles.sidebarToggleBtn}
                  variant="glass"
                  scheme="primary"
                  size="md"
                  title={
                    toolboxSidebar.isOpen
                      ? "Fechar painel de campos"
                      : "Abrir painel de campos"
                  }
                />
              </div>
            )}

            {/* Só aparece quando a topbar está fechada - uma vez aberta, o
                próprio ToolboxTopBar tem seu botão de fechar (onClose) */}
            {shouldShowTopBar && !toolboxTopBarOpen && (
              <div className={styles.toolboxToggleContainer}>
                <IconToggleButton
                  icon={LuPlus}
                  iconSize={20}
                  ariaLabel="Adicionar campo"
                  onClick={openToolboxTopBar}
                  className={styles.sidebarToggleBtn}
                  variant="glass"
                  scheme="primary"
                  size="md"
                  title="Adicionar campo"
                />
              </div>
            )}

            {/* Barra de ações Desktop*/}
            {!isTabletSmallDown && <FormActionToolbar isMobile={false} />}
          </div>
          )}

          {/* Barra de busca - apenas desktop */}
          {!isMobileLargeDown && <BuilderSearchInputBar isMobile={false} />}

          {/* Canvas do construtor */}
          <BuilderCanvas themeColor={theme.color} hasTools={hasTools} />

          {/* Barra de ações Mobile*/}
          {isTabletSmallDown && <FormActionToolbar isMobile={true} />}
        </div>
      </div>
    </BuilderDndProvider>
  );
};

export default BuildFormMainPage;
