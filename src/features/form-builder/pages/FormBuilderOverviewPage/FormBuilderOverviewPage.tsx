import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuFileX2 } from "react-icons/lu";
import { TbCubeSpark } from "react-icons/tb";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import GoogleFormsImportBanner from "./components/GoogleFormsImportBanner/GoogleFormsImportBanner";
import GoogleFormsImportFloatingPanel from "./components/GoogleFormsImportFloatingPanel";
import { useFormBuilderOverviewBehavior } from "./hooks/useFormBuilderOverviewBehavior";
import { useFormBuilderOverviewActions } from "./hooks/useFormBuilderOverviewActions";
import styles from "./FormBuilderOverviewPage.module.scss";
import FormBuilderOverviewHeader from "./components/FormBuilderOverviewHeader";
import FormBuilderOverviewBanner from "./components/FormBuilderOverviewBanner";
import FormBuilderTemplateSlider from "./components/FormBuilderTemplateSlider";
import FormBuilderDraftSlider from "./components/FormBuilderDraftSlider";
import { FormExportSelectionProvider } from "@/features/form-builder/contexts/FormExportSelectionContext";
import { useFormExportSelection } from "@/features/form-builder/contexts/FormExportSelectionContext/useFormExportSelection";
import FormExportSelectionFloatingPanel from "@/features/form-builder/components/BuilderPanelsGroup/panels/FormExportSelectionFloatingPanel";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import images from "@/shared/utils/ui/images/images";

const FormBuilderOverviewPage: React.FC = () => (
  // Provider próprio pra exportação em lote — precisa envolver tanto o
  // header (botão "Exportar formulários" chama `actions.openPanel`) quanto
  // o painel flutuante (controlado por `state.panel.isOpen`).
  <FormExportSelectionProvider>
    <FormBuilderOverviewPageContent />
  </FormExportSelectionProvider>
);

const FormBuilderOverviewPageContent: React.FC = () => {
  const { stats, drafts, templates, isLoading, isLoadingStats, removeDraftFromCache } =
    useFormBuilderOverviewBehavior();

  const { goToEditor, handleCreateFromScratch, handleContinueDraft, handleUseTemplate } =
    useFormBuilderOverviewActions({ onDraftRemoved: removeDraftFromCache });

  const { state: exportState, actions: exportActions } =
    useFormExportSelection();
  const navigate = useNavigate();

  const [isImportPanelOpen, setIsImportPanelOpen] = useState(false);
  const handleImport = () => setIsImportPanelOpen(true);

  const handleManageTemplates = () => {
    navigate(`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`);
  };

  const handleOpenTemplatePreview = (template: { id: string }) => {
    navigate(
      `${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios/${template.id}`,
    );
  };

  return (
    <ScreenFrame bodyVariant="custom">
      <FormBuilderOverviewHeader
        onCreateFromScratch={handleCreateFromScratch}
        onImport={handleImport}
        onExport={exportActions.openPanel}
        onManageTemplates={handleManageTemplates}
      />

      <FormExportSelectionFloatingPanel
        isOpen={exportState.panel.isOpen}
        onClose={exportActions.closePanel}
      />

      <GoogleFormsImportFloatingPanel
        isOpen={isImportPanelOpen}
        onClose={() => setIsImportPanelOpen(false)}
        onOpenDraft={goToEditor}
      />

      {isLoadingStats ? (
        <PageSkeleton sections={[260]} content="none" />
      ) : (
        <FormBuilderOverviewBanner
          stats={stats}
          backgroundImageUrl={
            images.forms_images.form_builder_overview_banner_illustration
          }
        />
      )}

      <ContentSection
        title="Continuando de onde você parou"
        className={styles.section}
      >
        {!isLoading && drafts.length === 0 ? (
          <EmptyStateFallback
            title="Nenhum rascunho em aberto"
            description="Comece um formulário do zero ou a partir de um template abaixo."
            icon={<LuFileX2 size={36} color="#999" />}
            size="small"
            variant="minimal"
          />
        ) : (
          <FormBuilderDraftSlider
            drafts={drafts}
            loading={isLoading}
            onContinue={handleContinueDraft}
          />
        )}
      </ContentSection>

      <ContentSection title="Comece por um template" className={styles.section}>
        {!isLoading && templates.length === 0 ? (
          <EmptyStateFallback
            title="Nenhum template feito até o momento"
            description="Crie um template para reaproveitar em formulários futuros."
            icon={<TbCubeSpark size={36} color="#999" />}
            size="small"
            variant="minimal"
          />
        ) : (
          <FormBuilderTemplateSlider
            templates={templates}
            loading={isLoading}
            onUse={handleUseTemplate}
            onOpenPreview={handleOpenTemplatePreview}
          />
        )}
      </ContentSection>

      <div className={styles.section}>
        <GoogleFormsImportBanner
          onImport={handleImport}
          onLearnMore={() =>
            navigate(CompleteDocumentationPaths.FORM_BUILDER_GOOGLE_IMPORT)
          }
          illustrationUrl={
            images.forms_images
              .form_builder_import_forms_background_illustration
          }
        />
      </div>
    </ScreenFrame>
  );
};

export default FormBuilderOverviewPage;
