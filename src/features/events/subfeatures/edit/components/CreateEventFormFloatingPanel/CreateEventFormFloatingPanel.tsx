import React from "react";
import { LuClipboardList, LuPlus } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar/BaseTabBar";
import ResourceToolbar from "@/shared/components/composition/toolbar/ResourceToolbar";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import UsableFormTemplateCard from "@/features/templates/components/UsableFormTemplateCard";
import UsableOwnFormCard from "@/features/events/components/UsableOwnFormCard/UsableOwnFormCard";
import {
  EventFormBasicInfoFields,
  EventFormSettingsFields,
} from "@/features/form/components/EventFormBasicFieldsForm";
import FormField from "@/shared/components/form/FormField";
import ThemeSidebarColorContent from "@/features/form-builder/components/BuilderThemeSidebar/components/ThemeSidebarColorContent";
import type { FormThemeColor } from "@/shared/types/form/form-theme.types";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventCreateForm } from "@/features/events/subfeatures/edit/contexts/EditEventCreateFormContext";
import { useCreateEventFormBehavior } from "@/features/form/hooks/useCreateEventFormBehavior";
import type { CreateEventFormMode } from "@/features/form/hooks/useCreateEventFormBehavior";
import GoogleFormsCreateTab from "@/features/form/components/GoogleFormsCreateTab";
import styles from "./CreateEventFormFloatingPanel.module.scss";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";

interface CreateFormPanelBodyProps {
  eventId: string | null;
  initialMode: CreateEventFormMode;
  onClose: () => void;
}

const MODE_TABS: { value: CreateEventFormMode; label: string }[] = [
  { value: "blank", label: "Em branco" },
  { value: "template", label: "A partir de um template" },
  { value: "own", label: "A partir dos meus formulários" },
  { value: "google", label: "Google Forms" },
];

const CreateFormPanelBody: React.FC<CreateFormPanelBodyProps> = ({
  eventId,
  initialMode,
  onClose,
}) => {
  const {
    mode,
    setMode,
    methods,
    submitBlank,
    isSubmittingBlank,
    templateSearch,
    templates,
    isLoadingTemplates,
    submitTemplate,
    isSubmittingTemplate,
    ownFormSearch,
    ownForms,
    isLoadingOwnForms,
    submitOwnForm,
    isSubmittingOwnForm,
    googlePicker,
    submitGoogle,
    isSubmittingGoogle,
  } = useCreateEventFormBehavior({ eventId, initialMode, onDone: onClose });

  return (
    <>
      <FloatingPanelHeader
        title="Novo formulário"
        icon={LuClipboardList}
        subtitle="Crie um formulário em branco ou a partir de um template."
        onClose={onClose}
      />

      <div className={styles.tabsWrapper}>
        <HorizontalScrollSlider>
          <BaseTabsBar
            tabs={MODE_TABS}
            activeTab={mode}
            onTabChange={setMode}
            variant="subtle"
          />
        </HorizontalScrollSlider>
      </div>

      {mode === "blank" ? (
        <BaseForm
          methods={methods}
          onSubmit={submitBlank}
          className={styles.form}
        >
          <FloatingPanelContent>
            <CustomWrapper fullHeight={false}>
              <ContentSection
                title="Informações básicas"
                description="Título e descrição do formulário."
              >
                <EventFormBasicInfoFields />
              </ContentSection>
            </CustomWrapper>

            <CustomWrapper fullHeight={false}>
              <ContentSection
                title="Configurações básicas"
                description="Regras de preenchimento e pontuação do formulário."
              >
                <EventFormSettingsFields />
              </ContentSection>
            </CustomWrapper>

            <CustomWrapper fullHeight={false}>
              <ContentSection
                title="Cor do tema"
                description="Escolha a cor de destaque usada no formulário."
              >
                <FormField name="themeColor" controller>
                  {({ field }) => (
                    <ThemeSidebarColorContent
                      selectedColor={(field?.value as FormThemeColor) ?? "blue"}
                      onColorSelect={(color) => field?.onChange(color)}
                      compact
                      itemsPerRow={5}
                    />
                  )}
                </FormField>
              </ContentSection>
            </CustomWrapper>
          </FloatingPanelContent>
          <FloatingPanelFooter>
            <Button
              type="button"
              scheme="neutral"
              variant="outline"
              onClick={onClose}
            >
              Cancelar
            </Button>
            <Button
              leftIcon={LuPlus}
              onClick={methods.handleSubmit(submitBlank)}
              loading={isSubmittingBlank}
            >
              Criar formulário
            </Button>
          </FloatingPanelFooter>
        </BaseForm>
      ) : mode === "template" ? (
        <>
          <FloatingPanelContent>
              <ResourceToolbar
                searchValue={templateSearch.search}
                onSearchChange={templateSearch.onSearchChange}
                searchPlaceholder="Buscar templates de formulário..."
              />

            <CustomWrapper fullHeight={false}>
              {templates.length === 0 && !isLoadingTemplates ? (
                <EmptyStateFallback
                  title="Nenhum template encontrado"
                  description="Tente outra busca ou crie um formulário em branco."
                />
              ) : (
                <div className={styles.templateGrid}>
                  {templates.map((template) => (
                    <UsableFormTemplateCard
                      key={template.id}
                      template={template}
                      onUse={submitTemplate}
                      useConfirmDescription="Um novo formulário é criado neste evento com as mesmas seções, perguntas e configurações do template, e o editor abre em seguida. O template não é alterado."
                    />
                  ))}
                </div>
              )}
            </CustomWrapper>
          </FloatingPanelContent>
          <FloatingPanelFooter>
            <Button
              type="button"
              scheme="neutral"
              variant="outline"
              onClick={onClose}
              disabled={isSubmittingTemplate}
            >
              Cancelar
            </Button>
          </FloatingPanelFooter>
        </>
      ) : mode === "own" ? (
        <>
          <FloatingPanelContent>
              <ResourceToolbar
                searchValue={ownFormSearch.search}
                onSearchChange={ownFormSearch.onSearchChange}
                searchPlaceholder="Buscar nos meus formulários..."
              />

            <CustomWrapper fullHeight={false}>
              {ownForms.length === 0 && !isLoadingOwnForms ? (
                <EmptyStateFallback
                  title="Nenhum formulário individual encontrado"
                  description="Você ainda não tem formulários individuais para reaproveitar aqui."
                />
              ) : (
                <div className={styles.templateGrid}>
                  {ownForms.map((form) => (
                    <UsableOwnFormCard
                      key={form.id}
                      form={form}
                      onUse={submitOwnForm}
                    />
                  ))}
                </div>
              )}
            </CustomWrapper>
          </FloatingPanelContent>
          <FloatingPanelFooter>
            <Button
              type="button"
              scheme="neutral"
              variant="outline"
              onClick={onClose}
              disabled={isSubmittingOwnForm}
            >
              Cancelar
            </Button>
          </FloatingPanelFooter>
        </>
      ) : (
        <>
          <FloatingPanelContent>
            <CustomWrapper fullHeight={false}>
              <GoogleFormsCreateTab
                isAuthenticated={googlePicker.googleAuth.isAuthenticated}
                isAuthenticating={googlePicker.isAuthenticating}
                isPickerBusy={googlePicker.isGooglePickerBusy}
                pickedForm={googlePicker.pickedForm}
                onConnect={googlePicker.connectAndPick}
                onPasteLink={googlePicker.pasteLink}
                onRemovePicked={googlePicker.clearPicked}
                onDisconnect={googlePicker.disconnectGoogle}
              />
            </CustomWrapper>
          </FloatingPanelContent>
          <FloatingPanelFooter>
            <Button
              type="button"
              scheme="neutral"
              variant="outline"
              onClick={onClose}
              disabled={isSubmittingGoogle}
            >
              Cancelar
            </Button>
            <Button
              leftIcon={LuPlus}
              onClick={submitGoogle}
              disabled={!googlePicker.pickedForm}
              loading={isSubmittingGoogle}
            >
              Criar formulário
            </Button>
          </FloatingPanelFooter>
        </>
      )}
    </>
  );
};

const CreateEventFormFloatingPanel: React.FC = () => {
  const { isOpen, initialMode, close } = useEditEventCreateForm();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={close}
      height="100%"
      size="sm"
      overflow="hidden"
    >
      <CreateFormPanelBody
        key={initialMode}
        eventId={eventId}
        initialMode={initialMode}
        onClose={close}
      />
    </BaseFloatingPanel>
  );
};

export default CreateEventFormFloatingPanel;
