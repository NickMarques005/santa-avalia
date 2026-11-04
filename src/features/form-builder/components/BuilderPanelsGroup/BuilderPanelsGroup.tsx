// components/floating-panels/BuilderPanelsGroup.tsx
import React from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useBuilderClipboardMenu } from "@/features/form-builder/contexts/BuilderClipboardMenuContext";
import { useBuilderMainMenu } from "@/features/form-builder/contexts/BuilderMainMenuContext";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import MoveToSectionFloatingPanel from "./panels/MoveToSectionFloatingPanel";
import BuilderShortcutsFloatingPanel from "./panels/BuilderShortcutsFloatingPanel";
import BuilderShortcutsTutorialBar from "../BuilderShortcutsTutorialBar";
import MakeFormCopyFloatingPanel from "./panels/MakeFormCopyFloatingPanel";
import BuilderFormSelectionFloatingPanel from "./panels/BuilderFormSelectionFloatingPanel";
import RubricEditorFloatingPanel from "./panels/RubricEditorFloatingPanel";
import ScoringManagementFloatingPanel from "./panels/ScoringManagementFloatingPanel";
import WeightsOverviewFloatingPanel from "./panels/WeightsOverviewFloatingPanel";
import ChoiceWeightsEditorFloatingPanel from "./panels/ChoiceWeightsEditorFloatingPanel";
import GridWeightsEditorFloatingPanel from "./panels/GridWeightsEditorFloatingPanel";
import ShareFormViewLinkFloatingPanel from "./panels/ShareFormViewLinkFloatingPanel";
import PublishFormFloatingPanel from "./panels/PublishFormFloatingPanel";
import PublishedFormFloatingPanel from "./panels/PublishedFormFloatingPanel";
import VersionsFloatingPanel from "./panels/VersionsFloatingPanel";
import SingleFormExportFloatingPanel from "./panels/SingleFormExportFloatingPanel";
import { useBuilderScoring } from "../../contexts/BuilderScoringContext";

// Componente que agrupa todos os painéis do Form Builder
const BuilderPanelsGroup: React.FC = () => {
  // Seções do store
  const sections = useFormBuilderStore((s) => s.sections.sections);
  const themeColor = useFormBuilderStore((state) => state.theme.color);

  // Painel de Move to Section (do ClipboardMenu)
  const clipboardMenu = useBuilderClipboardMenu();
  const { moveToSectionBehavior } = clipboardMenu;

  // Painéis do Menu Principal
  const {
    shortcutsPanel,
    shortcutsTutorial,
    formCopyPanel,
    makeFormCopy,
    isCopying,
    shareLinkPanel,
    closeShareLinkPanel,
    publishPanel,
    closePublishFormPanel,
    publishedFormPanel,
    closePublishedFormPanel,
    versionsPanel,
    closeVersionsPanel,
    exportPanel,
    closeExportPanel,
  } = useBuilderMainMenu();

  const {
    rubricEditorOpen,
    closeRubricEditor,
    scoringManagementPanelOpen,
    closeScoringManagementPanel,
    weightsOverviewPanelOpen,
    closeWeightsOverviewPanel,
    choiceWeightsEditorState,
    closeChoiceWeightsEditor,
    gridWeightsEditorState,
    closeGridWeightsEditor,
  } = useBuilderScoring();

  // Painel de Importação de Questões
  const { state: importState, actions: importActions } =
    useBuilderFormSelection();

  // Form data
  const { currentForm } = useCurrentBuildForm();

  return (
    <>
      {/* Painel de Mover para Seção */}
      {moveToSectionBehavior.isOpen && (
        <MoveToSectionFloatingPanel
          ref={clipboardMenu.refs.moveToSectionPanelRef}
          isOpen={moveToSectionBehavior.isOpen}
          onClose={moveToSectionBehavior.close}
          sections={sections.map((s) => ({
            id: s.id,
            title: s.title || "Sem título",
          }))}
          onConfirm={moveToSectionBehavior.moveToSection}
          itemsCount={moveToSectionBehavior.itemsToMove.length}
        />
      )}

      {/* Painel de Atalhos */}
      <BuilderShortcutsFloatingPanel
        isOpen={shortcutsPanel.isOpen}
        onClose={shortcutsPanel.close}
        onStartTutorial={() => {
          shortcutsPanel.close();
          shortcutsTutorial.open();
        }}
      />

      {/* Barra do modo tutorial de atalhos */}
      {shortcutsTutorial.isOpen && (
        <BuilderShortcutsTutorialBar onExit={shortcutsTutorial.close} />
      )}

      {/* Painel de Cópia de Formulário */}
      <MakeFormCopyFloatingPanel
        isOpen={formCopyPanel.isOpen}
        onClose={formCopyPanel.close}
        originalFormTitle={currentForm?.title}
        onConfirmCopy={makeFormCopy}
        isLoading={isCopying}
        formId={currentForm?.id}
      />

      {/* Painel de Importação de Questões */}
      <BuilderFormSelectionFloatingPanel
        isOpen={importState.panel.isOpen}
        onClose={importActions.closePanel}
      />

      {/* Painel de Edição de Rubricas */}
      <RubricEditorFloatingPanel
        isOpen={rubricEditorOpen}
        onClose={closeRubricEditor}
        themeColor={themeColor}
      />

      {/* Painel de Gerenciamento de Scoring */}
      <ScoringManagementFloatingPanel
        isOpen={scoringManagementPanelOpen}
        onClose={closeScoringManagementPanel}
        themeColor={themeColor}
      />

      {/* Painel de Gerenciamento de Pesos por Item (visão linear) */}
      <WeightsOverviewFloatingPanel
        isOpen={weightsOverviewPanelOpen}
        onClose={closeWeightsOverviewPanel}
        themeColor={themeColor}
      />

      {/* Painel de Link de Visualização (só type:"single") */}
      <ShareFormViewLinkFloatingPanel
        isOpen={shareLinkPanel.isOpen}
        onClose={closeShareLinkPanel}
        formId={currentForm?.id ?? null}
      />

      {/* Painel de Publicação */}
      <PublishFormFloatingPanel
        isOpen={publishPanel.isOpen}
        onClose={closePublishFormPanel}
        formId={currentForm?.id ?? null}
      />

      {/* Painel de Form Publicado (status + despublicar) */}
      <PublishedFormFloatingPanel
        isOpen={publishedFormPanel.isOpen}
        onClose={closePublishedFormPanel}
        formId={currentForm?.id ?? null}
      />

      {/* Painel de Histórico de Versões */}
      <VersionsFloatingPanel
        isOpen={versionsPanel.isOpen}
        onClose={closeVersionsPanel}
        formId={currentForm?.id ?? null}
      />

      {/* Painel de Exportação do form atual */}
      <SingleFormExportFloatingPanel isOpen={exportPanel.isOpen} onClose={closeExportPanel} />

      {/* Painel de Edição de Choice Weights */}
      {choiceWeightsEditorState.isOpen &&
        choiceWeightsEditorState.sectionId &&
        choiceWeightsEditorState.questionId && (
          <ChoiceWeightsEditorFloatingPanel
            isOpen={choiceWeightsEditorState.isOpen}
            sectionId={choiceWeightsEditorState.sectionId}
            questionId={choiceWeightsEditorState.questionId}
            onClose={closeChoiceWeightsEditor}
            themeColor={themeColor}
          />
        )}

      {/* Painel de Edição de Grid Weights */}
      {gridWeightsEditorState.isOpen &&
        gridWeightsEditorState.sectionId &&
        gridWeightsEditorState.questionId && (
          <GridWeightsEditorFloatingPanel
            isOpen={gridWeightsEditorState.isOpen}
            sectionId={gridWeightsEditorState.sectionId}
            questionId={gridWeightsEditorState.questionId}
            onClose={closeGridWeightsEditor}
            themeColor={themeColor}
          />
        )}
    </>
  );
};

export default BuilderPanelsGroup;
