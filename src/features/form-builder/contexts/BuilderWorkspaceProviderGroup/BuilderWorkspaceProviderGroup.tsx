import React from "react";
import { FormBuilderThemeProvider } from "../FormBuilderThemeContext";
import { FormBuilderCollapseProvider } from "@/features/form-builder/contexts/FormBuilderCollapseContext";
import { FormBuilderSelectionProvider } from "@/features/form-builder/contexts/FormBuilderSelectionContext";
import { FormContentFeatureProvider } from "@/features/form-builder/contexts/FormContentFeatureContext";
import { BuilderShortcutProvider } from "../BuilderShortcutContext";
import { BuilderFormMappingProvider } from "../BuilderFormMappingContext";
import { BuilderItemNavigationProvider } from "../BuilderItemNavigationContext";
import { BuilderFormActionsProvider } from "../BuilderFormActionsContext";
import { BuilderMainMenuProvider } from "../BuilderMainMenuContext";
import { BuilderWorkspaceProviderGroupProps } from "./types";
import { useInitializeBuilderShortcuts } from "../../hooks/shortcut/useInitializeBuilderShortcuts";
import { BuilderMediaAlignmentProvider } from "../BuilderMediaAligmentContext";
import { FormToolbarActionsProvider } from "../FormToolbarActionsContext";
import { BuilderTabNavigationProvider } from "../BuilderTabNavigationContext";
import { BuilderImportQuestionsProvider } from "../BuilderImportQuestionsContext";
import { BuilderFormSelectionProvider } from "../BuilderFormSelectionContext";
import { FormBuilderEditSelectionProvider } from "../FormBuilderEditSelectionContext";
import { FormBuilderClipboardProvider } from "../FormBuilderClipboardContext";
import { BuilderHistoryProvider } from "../BuilderHistoryContext";
import { BuilderClipboardMenuProvider } from "../BuilderClipboardMenuContext";
import BuilderSettingsProvider from "../BuilderSettingsContext";
import { BuilderItemDisplacementProvider } from "../BuilderItemDisplacementContext";
import { BuilderSearchItemProvider } from "../BuilderSearchItemContext";
import { BuilderScoringProvider } from "../BuilderScoringContext";
import { FormBuilderYjsProvider } from "../FormBuilderYjsContext";
import { useFormMetaRemoteSync } from "../../hooks/collaboration/useFormMetaRemoteSync";

/**
 * Componente interno que inicializa os shortcuts
 * Deve estar dentro de todos os providers necessários
 */
const ShortcutsInitializer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useInitializeBuilderShortcuts();
  return <>{children}</>;
};

// Nome, cabeçalho, tema, configurações e pontuação que outro colaborador salvou chegam ao store
const FormMetaRemoteSync = () => {
  useFormMetaRemoteSync();
  return null;
};

/**
 * Provider Group principal do Form Builder Workspace
 * Agrupa todos os contexts necessários na ordem correta
 */
const BuilderWorkspaceProviderGroup: React.FC<BuilderWorkspaceProviderGroupProps> = ({
  children
}) => {
  return (
    <FormBuilderYjsProvider>
    <BuilderShortcutProvider enabled>
      {/* Configurações do formulário */}
      <BuilderSettingsProvider>
        {/* Sistema de pontuação*/}
        <BuilderScoringProvider>
          {/* Theme */}
          <FormBuilderThemeProvider>
            {/* Mapeamento de itens (para navegação e deslocamento) */}
            <BuilderFormMappingProvider>
              {/* Navegação entre tabs/seções */}
              <BuilderTabNavigationProvider>
                {/* Seleção */}
                <FormBuilderSelectionProvider>
                  {/* Gerencia seleção múltipla para operações de edição */}
                  <FormBuilderEditSelectionProvider>
                    {/* Gerencia área de transferência (copy/cut/paste) */}
                    <FormBuilderClipboardProvider>
                      {/* Collapse/Expand */}
                      <FormBuilderCollapseProvider>
                        {/* Features de conteúdo */}
                        <FormContentFeatureProvider>
                          {/* Ações do formulário */}
                          <BuilderFormActionsProvider>
                            {/* Navegação entre itens */}
                            <BuilderItemNavigationProvider>
                              {/* Deslocamento de itens (mover para cima/baixo) */}
                              <BuilderItemDisplacementProvider>
                                {/* Busca de itens do formulário */}
                                <BuilderSearchItemProvider>
                                  {/* Menu principal */}
                                  <BuilderMainMenuProvider>
                                    {/* Alinhamento de mídia */}
                                    <BuilderMediaAlignmentProvider>
                                      {/* Importação de perguntas */}
                                      <BuilderImportQuestionsProvider>
                                        {/* Seleção de formulários */}
                                        <BuilderFormSelectionProvider>
                                          {/* Ações da barra de ferramentas */}
                                          <FormToolbarActionsProvider>
                                            {/* Histórico do builder */}
                                            <BuilderHistoryProvider>
                                              {/* Menu de clipboard */}
                                              <BuilderClipboardMenuProvider>
                                                {/* Inicializa shortcuts após todos os providers */}
                                                <ShortcutsInitializer>
                                                  <FormMetaRemoteSync />
                                                  {children}
                                                </ShortcutsInitializer>
                                              </BuilderClipboardMenuProvider>
                                            </BuilderHistoryProvider>
                                          </FormToolbarActionsProvider>
                                        </BuilderFormSelectionProvider>
                                      </BuilderImportQuestionsProvider>
                                    </BuilderMediaAlignmentProvider>
                                  </BuilderMainMenuProvider>
                                </BuilderSearchItemProvider>
                              </BuilderItemDisplacementProvider>
                            </BuilderItemNavigationProvider>
                          </BuilderFormActionsProvider>
                        </FormContentFeatureProvider>
                      </FormBuilderCollapseProvider>
                    </FormBuilderClipboardProvider>
                  </FormBuilderEditSelectionProvider>
                </FormBuilderSelectionProvider>
              </BuilderTabNavigationProvider>
            </BuilderFormMappingProvider>
          </FormBuilderThemeProvider>
        </BuilderScoringProvider>
      </BuilderSettingsProvider>
    </BuilderShortcutProvider>
    </FormBuilderYjsProvider>
  );
};

export default BuilderWorkspaceProviderGroup;