import Button from "@/shared/components/controls/toggle/button/Button";
import { Outlet } from "react-router-dom";
import styles from "./FormBuilderWorkspaceLayout.module.scss";
import FormBuilderWorkspaceHeader from "../components/FormBuilderWorkspaceHeader";
import SingleFormContentPopover from "../../SingleFormContentPopover/SingleFormContentPopover";
import EventFormContentPopover from "../../EventFormContentPopover/EventFormContentPopover";
import FormBuilderLoaderBox from "@/shared/components/feedback/loader/FormBuilderLoaderBox";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useAppNavigation } from "@/shared/hooks/navigation/nav-types/useAppNavigation";
import { useFormInfoPopovers } from "@/features/form-builder/hooks/ui/useFormInfoPopovers";
import FormSnapshotRenderTarget from "../../FormSnapshotRenderTarget";
import BuilderPanelsGroup from "../../BuilderPanelsGroup";
import BuilderThemeSidebar from "../../BuilderThemeSidebar";
import BuilderImportQuestionsSidebar from "../../BuilderImportQuestionSidebar";
import EditFormBasicInfoFloatingPanel from "../../BuilderPanelsGroup/panels/EditFormBasicInfoFloatingPanel";
import { LuFiles } from "react-icons/lu";

const FormBuilderWorkspaceLayout = () => {
  const { singleFormPopover, eventFormPopover, editFormInfoPanel, formData } =
    useFormInfoPopovers();
  const { isTabletLargeDown } = useResponsive();
  const { navigateToFormBuilder } = useAppNavigation();
  const { isLoading, isLoadingRelated } = useCurrentBuildForm();

  // Captura de screenshot (thumbnail) não depende mais de um hook React —
  // o checkpoint automático (Padrão 3: debounce + teto máximo + guarda de
  // diff) roda dentro da store (`scheduleCheckpoint`, persistence.actions.ts)
  // e cobre screenshot + versão juntos. `FormSnapshotRenderTarget` abaixo
  // continua sendo o alvo real da captura.

  if (isLoading || isLoadingRelated) {
    return (
      <FormBuilderLoaderBox
        size={isTabletLargeDown ? 100 : 140}
        loaderSize={55}
        message="Carregando formulário"
        showMessage={true}
      />
    );
  }
  if (!formData) {
    return (
      <div className={styles.errorState}>
        <EmptyStateFallback
          title={"Formulário não encontrado"}
          description={
            "Oops! Parece que esse formulário não está registrado em nosso banco."
          }
          illustrationSrc={images.state_images.illustrations.large_not_found}
          illustrationAlt={"Imagem de ilustração de formulário não encontrado"}
          size={"medium"}
          cta={
            <Button leftIcon={LuFiles} onClick={navigateToFormBuilder}>
              {"Voltar aos Formulários"}
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className={styles.workspaceContainer}>
      <FormBuilderWorkspaceHeader />

      <main className={styles.mainContent}>
        {/* Barra lateral de temas */}
        <BuilderThemeSidebar />
        {/* Barra lateral de importar questões */}
        <BuilderImportQuestionsSidebar />
        <Outlet />
      </main>

      {/* Fora da viewport — só existe pra servir de alvo de captura do
          snapshot (thumbnail). Ver `captureFormSnapshot.helper.ts`. */}
      <FormSnapshotRenderTarget />

      {/* Popovers de Informação do Formulário */}
      {formData.type === "single" && (
        <SingleFormContentPopover
          isOpen={singleFormPopover.isOpen}
          onClose={singleFormPopover.close}
          triggerRef={singleFormPopover.triggerRef}
          formImage={formData.formImage}
          formTitle={formData.title}
          formDescription={formData.description}
          createdAt={formData.createdAt}
          updatedAt={formData.updatedAt}
          questionsCount={formData.questionsCount}
          responsesCount={formData.responsesCount}
          status={formData.status}
          onEdit={() => {
            singleFormPopover.close();
            editFormInfoPanel.open();
          }}
        />
      )}

      {formData.type === "event" && (
        <EventFormContentPopover
          isOpen={eventFormPopover.isOpen}
          onClose={eventFormPopover.close}
          triggerRef={eventFormPopover.triggerRef}
          formId={formData.formId}
          formImage={formData.formImage}
          formTitle={formData.title}
          formDescription={formData.description}
          eventId={formData.eventId}
          eventName={formData.eventName}
          eventDate={formData.eventDate}
          eventLocation={formData.eventLocation}
          eventImage={formData.eventImage}
          projects={formData.projects}
          activeActors={formData.activeActors}
          questionsCount={formData.questionsCount}
          responsesCount={formData.responsesCount}
          status={formData.status}
          createdAt={formData.createdAt}
          updatedAt={formData.updatedAt}
          onEdit={() => {
            eventFormPopover.close();
            editFormInfoPanel.open();
          }}
        />
      )}

      <EditFormBasicInfoFloatingPanel
        isOpen={editFormInfoPanel.isOpen}
        onClose={editFormInfoPanel.close}
      />

      {/* Todos os painéis flutuantes do Builder */}
      <BuilderPanelsGroup />
    </div>
  );
};

export default FormBuilderWorkspaceLayout;
