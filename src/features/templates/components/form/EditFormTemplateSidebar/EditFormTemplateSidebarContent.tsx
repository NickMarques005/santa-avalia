import React from "react";
import { LuPencil } from "react-icons/lu";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import FormField from "@/shared/components/form/FormField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import TemplateSettingsSection from "@/features/templates/components/TemplateSettingsSection";
import { useEditTemplateFormBehavior } from "@/features/templates/hooks/useEditTemplateFormBehavior";
import { FormTemplate } from "@/features/templates/types/template-form.types";
import styles from "./EditFormTemplateSidebar.module.scss";

interface EditFormTemplateSidebarContentProps {
  template: FormTemplate;
  isOpen: boolean;
  onClose: () => void;
}

// Chaveado pelo id do template no componente pai — reseta o form sempre que
// abre um template diferente, em vez de reaproveitar estado stale (mesmo
// padrão de EditDisciplineTemplateSidebarContent).
const EditFormTemplateSidebarContent: React.FC<EditFormTemplateSidebarContentProps> = ({
  template,
  isOpen,
  onClose,
}) => {
  const {
    methods,
    submit,
    isSubmitting,
    canEditSettings,
    canPromoteShared,
    canPromoteGlobal,
    visibilityDraft,
    setVisibilityDraft,
  } = useEditTemplateFormBehavior({ template, onDone: onClose });

  const tags = methods.watch("tags");
  const isEditableByOthers = methods.watch("isEditableByOthers");

  return (
    <RetractableSidebar
      open={isOpen}
      onClose={onClose}
      size="md"
      title="Editar template"
      subtitle="Atualize os dados desse template de formulário."
      icon={LuPencil}
      footer={
        <>
          <Button type="button" scheme="neutral" variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={methods.handleSubmit(submit)}
            loading={isSubmitting}
            disabled={!canEditSettings}
          >
            Salvar
          </Button>
        </>
      }
    >
      <BaseForm methods={methods} onSubmit={submit}>
        <div className={styles.formSections}>
          <FormField name="title" controller>
            {({ field, fieldState }) => (
              <FormInputField
                id={`form-template-title-${template.id}`}
                placeholder="Ex: Avaliação de TCC"
                value={(field?.value as string) ?? ""}
                onChange={field?.onChange}
                onBlur={field?.onBlur}
                errorMessage={fieldState?.error?.message}
                showTitle
                title="Título"
                required
                theme="default"
                showErrorBalloon={false}
              />
            )}
          </FormField>

          <FormField name="description" controller>
            {({ field, fieldState }) => (
              <FormTextAreaField
                id={`form-template-description-${template.id}`}
                value={(field?.value as string) ?? ""}
                onChange={(e) => field?.onChange(e?.target?.value ?? e)}
                onBlur={field?.onBlur}
                placeholder="Descreva brevemente esse template (opcional)"
                rows={3}
                maxLength={2000}
                showCharCount
                showTitle
                label="Descrição"
                theme="default"
                errorMessage={fieldState?.error?.message}
              />
            )}
          </FormField>

          <TemplateSettingsSection
            visibility={template.visibility}
            visibilityDraft={visibilityDraft}
            onVisibilityChange={setVisibilityDraft}
            tags={tags}
            onTagsChange={(next) => methods.setValue("tags", next, { shouldDirty: true })}
            isEditableByOthers={isEditableByOthers}
            onIsEditableByOthersChange={(value) =>
              methods.setValue("isEditableByOthers", value, { shouldDirty: true })
            }
            usageCount={template.usageCount}
            lastUsedAt={template.lastUsedAt}
            canEditSettings={canEditSettings}
            canPromoteToShared={canPromoteShared}
            canPromoteToGlobal={canPromoteGlobal}
          />
        </div>
      </BaseForm>
    </RetractableSidebar>
  );
};

export default EditFormTemplateSidebarContent;
