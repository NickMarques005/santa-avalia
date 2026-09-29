import React from "react";
import { LuPencil } from "react-icons/lu";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import DisciplineFieldsForm from "@/features/disciplines/components/DisciplineFieldsForm";
import TemplateSettingsSection from "@/features/templates/components/TemplateSettingsSection";
import { useEditTemplateDisciplineBehavior } from "@/features/templates/hooks/useEditTemplateDisciplineBehavior";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import styles from "./EditDisciplineTemplateSidebar.module.scss";

interface EditDisciplineTemplateSidebarContentProps {
  template: TemplateDiscipline;
  isOpen: boolean;
  onClose: () => void;
}

// Chaveado pelo id do template no componente pai (mesmo raciocínio de
// AddTemplateToEventsFloatingPanel) — reseta o form sempre que abre um
// template diferente, em vez de reaproveitar estado stale.
const EditDisciplineTemplateSidebarContent: React.FC<
  EditDisciplineTemplateSidebarContentProps
> = ({ template, isOpen, onClose }) => {
  const {
    methods,
    submit,
    isSubmitting,
    canEditSettings,
    canPromoteShared,
    canPromoteGlobal,
    visibilityDraft,
    setVisibilityDraft,
  } = useEditTemplateDisciplineBehavior({ template, onDone: onClose });

  const tags = methods.watch("tags");
  const isEditableByOthers = methods.watch("isEditableByOthers");

  return (
    <RetractableSidebar
      open={isOpen}
      onClose={onClose}
      size="md"
      title="Editar template"
      subtitle="Atualize os dados desse template de disciplina."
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
          <DisciplineFieldsForm
            disciplineId={template.id}
            initialAvatarUrl={template.avatarUrl ?? null}
            initialImageId={template.image?.imageId ?? null}
          />

          <TemplateSettingsSection
            visibility={template.visibility}
            visibilityDraft={visibilityDraft}
            onVisibilityChange={setVisibilityDraft}
            tags={tags}
            onTagsChange={(next) =>
              methods.setValue("tags", next, { shouldDirty: true })
            }
            isEditableByOthers={isEditableByOthers}
            onIsEditableByOthersChange={(value) =>
              methods.setValue("isEditableByOthers", value, {
                shouldDirty: true,
              })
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

export default EditDisciplineTemplateSidebarContent;
