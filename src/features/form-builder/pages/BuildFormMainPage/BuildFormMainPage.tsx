import React from "react";
import { AnimatePresence } from "framer-motion";
import styles from "./BuildFormMainPage.module.scss";
import ToolboxSidebar from "./components/field-toolbox/ToolboxSidebar";
import ToolboxTopBar from "./components/field-toolbox/ToolboxTopBar";
import BuilderCanvas from "./components/BuilderCanvas";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import useAvailableSpace from "@/shared/hooks/ui/useAvailableSpace";
import { useFormBuilderTheme } from "../../contexts/FormBuilderThemeContext";
import FormActionToolbar from "./components/FormActionToolbar";
import { useFormDropFieldBehavior } from "./hooks/useFormDropFieldBehavior";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useQuestionToolboxSidebarBehavior } from "./hooks/useQuestionToolboxSidebar";
import { useToolboxAdaptiveBehavior } from "./hooks/useToolboxAdaptiveBehavior";
import { FormQuestionType } from "@/shared/types/features/form/form-question-config.types";
import BuilderClipboardMenu from "../../components/BuilderClipboardMenu";
import clsx from "clsx";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { BuilderDndProvider } from "../../contexts/BuilderDndContext";
import { useBuilderInitializeUnsavedData } from "../../hooks/saving/useBuilderInitializeUnsavedData";
import BuilderSearchInputBar from "../../components/BuilderSearchInputBar";
import {
  TbLayoutSidebarLeftCollapse,
  TbLayoutSidebarLeftExpand,
} from "react-icons/tb";

const BuildFormMainPage: React.FC = () => {
  const { isTabletSmallDown, isMobileLargeDown } = useResponsive(); // Responsividade

  // Comportameto do sidebar de toolbox de perguntas
  const toolboxSidebar = useQuestionToolboxSidebarBehavior({
    initialCollapsed: true,
    initialOpen: false,
  });

  // Comportamento adaptativo do toolbox
  const { shouldShowSidebar, shouldShowTopBar } = useToolboxAdaptiveBehavior();

  const { theme } = useFormBuilderTheme(); // Tema atual do form builder
  const { handleDropField } = useFormDropFieldBehavior(); // Comportamento de drop de campo na área de trabalho
  const sections = useFormBuilderStore((s) => s.sections.sections); // Seções do formulário
  const isFormDirty = useFormBuilderStore((s) => s.ui.isDirty); // Verifica se o formulário está com alterações não salvas

  // Inicializa rastreamento de dados não salvos
  useBuilderInitializeUnsavedData({
    isFormDirty,
  });

  const { height: availableHeight, targetRef: workspaceRef } =
    useAvailableSpace({
      observeResize: true,
      listenScroll: false,
    }); // Altura disponível para o workspace

  // Função para adicionar campo via mobile (top bar)
  const handleAddFieldMobile = (fieldType: FormQuestionType) => {
    handleDropField(fieldType);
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

        {/* Menu de clipboard */}
        <BuilderClipboardMenu />

        <div
          className={styles.workspaceWrapper}
          style={{
            paddingLeft: shouldShowSidebar
              ? `${toolboxSidebar.getSidebarWidth()}px`
              : 0,
            height: availableHeight > 0 ? `${availableHeight}px` : 0,
          }}
        >
          {/* Barra de ferramentas no topo */}
          {shouldShowTopBar && (
            <div className={styles.topBarWrapper}>
              <ToolboxTopBar onAddField={handleAddFieldMobile} />
            </div>
          )}

          {/* Barra de ferramentas */}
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

            {/* Barra de ações Desktop*/}
            {!isTabletSmallDown && <FormActionToolbar isMobile={false} />}
          </div>

          {/* Barra de busca - apenas desktop */}
          {!isMobileLargeDown && <BuilderSearchInputBar isMobile={false} />}

          {/* Canvas do construtor */}
          <BuilderCanvas themeColor={theme.color} />

          {/* Barra de ações Mobile*/}
          {isTabletSmallDown && <FormActionToolbar isMobile={true} />}
        </div>
      </div>
    </BuilderDndProvider>
  );
};

export default BuildFormMainPage;
