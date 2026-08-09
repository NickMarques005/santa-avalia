import React from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuFileX2 } from "react-icons/lu";
import GoogleFormsImportBanner from "./components/GoogleFormsImportBanner/GoogleFormsImportBanner";
import { useFormBuilderOverview } from "./hooks/useFormBuilderOverview";
import styles from "./FormBuilderOverviewPage.module.scss";
import { FormBuilderDraftItem } from "./types/form-builder-overview.types";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import FormBuilderOverviewHeader from "./components/FormBuilderOverviewHeader";
import FormBuilderOverviewBanner from "./components/FormBuilderOverviewBanner";
import FormBuilderTemplateSlider from "./components/FormBuilderTemplateSlider";
import FormBuilderDraftSlider from "./components/FormBuilderDraftSlider";

const FormBuilderOverviewPage: React.FC = () => {
  const { stats, drafts, templates, isLoading } = useFormBuilderOverview();

  const goToEditor = (id: string) => {
    // TODO: navigate(`/form-builder/criar/${id}`)
    console.log("abrir editor", id);
  };

  const handleCreateFromScratch = () => {
    // TODO: criar formulário vazio no backend e navegar pro id retornado
    console.log("criar do zero");
  };

  const handleImport = () => {
    console.log("abrir fluxo de importação");
  };

  const handleContinueDraft = (draft: FormBuilderDraftItem) =>
    goToEditor(draft.id);

  const handleUseTemplate = (template: EditFormTemplateItem) => {
    // TODO: criar formulário a partir do template e navegar direto pro editor
    console.log("usar template", template.id);
  };

  return (
    <ScreenFrame bodyVariant="custom">
      <FormBuilderOverviewHeader
        onCreateFromScratch={handleCreateFromScratch}
        onImport={handleImport}
        onExport={() => console.log("exportar formulários")}
        onManageTemplates={() => console.log("gerenciar templates")}
      />

      <FormBuilderOverviewBanner stats={stats} />

      <ContentSection
        title="Continuando de onde você parou"
        className={styles.section}
      >
        {drafts.length === 0 ? (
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
        <FormBuilderTemplateSlider
          templates={templates}
          loading={isLoading}
          onUse={handleUseTemplate}
          onOpenPreview={(template) => console.log("preview", template.id)}
        />
      </ContentSection>

      <div className={styles.section}>
        <GoogleFormsImportBanner
          onImport={handleImport}
          onLearnMore={() => console.log("saiba como funciona")}
        />
      </div>
    </ScreenFrame>
  );
};

export default FormBuilderOverviewPage;
