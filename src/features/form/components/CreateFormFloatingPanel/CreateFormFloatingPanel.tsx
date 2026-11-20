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
import {
  EventFormBasicInfoFields,
  EventFormSettingsFields,
} from "@/features/form/components/EventFormBasicFieldsForm";
import FormField from "@/shared/components/form/FormField";
import ThemeSidebarColorContent from "@/features/form-builder/components/BuilderThemeSidebar/components/ThemeSidebarColorContent";
import type { FormThemeColor } from "@/features/form/types/form-theme.types";
import { useCreateFormPanel } from "@/app/contexts/global/app/form/CreateFormPanelContext";
import { useCreateStandaloneFormBehavior } from "@/features/form/hooks/useCreateStandaloneFormBehavior";
import type { CreateStandaloneFormMode } from "@/features/form/hooks/useCreateStandaloneFormBehavior";
import GoogleFormsCreateTab from "@/features/form/components/GoogleFormsCreateTab";
import styles from "./CreateFormFloatingPanel.module.scss";

interface CreateFormPanelBodyProps {
  onClose: () => void;
}

const MODE_TABS: { value: CreateStandaloneFormMode; label: string }[] = [
  { value: "blank", label: "Em branco" },
  { value: "template", label: "A partir de um template" },
  { value: "google", label: "Google Forms" },
];

const CreateFormPanelBody: React.FC<CreateFormPanelBodyProps> = ({ onClose }) => {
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
    googlePicker,
    submitGoogle,
    isSubmittingGoogle,
  } = useCreateStandaloneFormBehavior({ onDone: onClose });

  return (
    <>
      <FloatingPanelHeader
        title="Novo formulário"
        icon={LuClipboardList}
        subtitle="Crie um formulário individual em branco ou a partir de um template."
        onClose={onClose}
      />

      <div className={styles.tabsWrapper}>
        <BaseTabsBar
          tabs={MODE_TABS}
          activeTab={mode}
          onTabChange={setMode}
          variant="subtle"
        />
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
            <CustomWrapper fullHeight={false}>
              <ResourceToolbar
                searchValue={templateSearch.search}
                onSearchChange={templateSearch.onSearchChange}
                searchPlaceholder="Buscar templates de formulário..."
              />
            </CustomWrapper>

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

const CreateFormFloatingPanel: React.FC = () => {
  const { isOpen, close } = useCreateFormPanel();

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={close}
      height="100%"
      size="sm"
      overflow="hidden"
    >
      <CreateFormPanelBody key={isOpen ? "open" : "closed"} onClose={close} />
    </BaseFloatingPanel>
  );
};

export default CreateFormFloatingPanel;
