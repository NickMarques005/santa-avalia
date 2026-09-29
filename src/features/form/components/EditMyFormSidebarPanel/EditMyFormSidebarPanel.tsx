import React from "react";
import { LuClipboardList } from "react-icons/lu";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import FormField from "@/shared/components/form/FormField";
import {
  EventFormBasicInfoFields,
  EventFormSettingsFields,
} from "@/features/form/components/EventFormBasicFieldsForm";
import ThemeSidebarColorContent from "@/features/form-builder/components/BuilderThemeSidebar/components/ThemeSidebarColorContent";
import type { FormThemeColor } from "@/features/form/types/form-theme.types";
import { useEditMyFormBehavior } from "@/features/form/hooks/useEditMyFormBehavior";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";
import styles from "./EditMyFormSidebarPanel.module.scss";

interface EditMyFormSidebarPanelContentProps {
  item: FormOverviewItem;
  isOpen: boolean;
  onClose: () => void;
}

// Sem `contained`/`mode` — mesma razão do EditDisciplineTemplateSidebar:
// vive numa página roteada de verdade (OverviewFormsPage), sem ancestral
// position:relative preparado pra push/overlay.
const EditMyFormSidebarPanelContent: React.FC<EditMyFormSidebarPanelContentProps> = ({
  item,
  isOpen,
  onClose,
}) => {
  const { methods, submit, isSubmitting } = useEditMyFormBehavior({
    item,
    onDone: onClose,
  });

  return (
    <RetractableSidebar
      open={isOpen}
      onClose={onClose}
      title="Editar informações"
      subtitle="Atualize os dados básicos desse formulário."
      icon={LuClipboardList}
      footer={
        <Button type="button" onClick={methods.handleSubmit(submit)} loading={isSubmitting}>
          Salvar
        </Button>
      }
    >
      <BaseForm methods={methods} onSubmit={submit}>
        <div className={styles.fields}>
          <EventFormBasicInfoFields formId={item.id} />
          <EventFormSettingsFields formId={item.id} />
          <FormField name="themeColor" controller>
            {({ field }) => (
              <ThemeSidebarColorContent
                selectedColor={(field?.value as FormThemeColor) ?? "blue"}
                onColorSelect={(color) => field?.onChange(color)}
              />
            )}
          </FormField>
        </div>
      </BaseForm>
    </RetractableSidebar>
  );
};

export interface EditMyFormSidebarPanelProps {
  open: boolean;
  onClose: () => void;
  item: FormOverviewItem | null;
}

// Editar informações básicas (título/descrição/tema/config) de um form da
// listagem "Meus Formulários" — sem navegar pro Form Builder, ver
// useOverviewFormActions. `key={item.id}` garante form fresco se o usuário
// abrir "Editar" de um item diferente sem fechar o anterior primeiro.
const EditMyFormSidebarPanel: React.FC<EditMyFormSidebarPanelProps> = ({
  open,
  onClose,
  item,
}) => {
  if (!item) return null;

  return (
    <EditMyFormSidebarPanelContent
      key={item.id}
      item={item}
      isOpen={open}
      onClose={onClose}
    />
  );
};

export default EditMyFormSidebarPanel;
