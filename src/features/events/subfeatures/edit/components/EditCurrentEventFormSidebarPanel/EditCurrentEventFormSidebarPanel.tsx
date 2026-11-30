import React, { useEffect } from "react";
import { LuClipboardList } from "react-icons/lu";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import {
  EventFormBasicInfoFields,
  EventFormSettingsFields,
} from "@/features/form/components/EventFormBasicFieldsForm";
import FormField from "@/shared/components/form/FormField";
import ThemeSidebarColorContent from "@/features/form-builder/components/BuilderThemeSidebar/components/ThemeSidebarColorContent";
import type { FormThemeColor } from "@/shared/types/form/form-theme.types";
import { useScreenSidePanel } from "@/shared/components/composition/screen/ScreenSidePanel";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventFormDetail } from "@/features/events/subfeatures/edit/contexts/EditEventFormDetailContext";
import { useResourcesCollaboration } from "@/features/events/subfeatures/edit/contexts/ResourcesCollaborationContext";
import { useEditEventFormBehavior } from "@/features/form/hooks/useEditEventFormBehavior";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import styles from "./EditCurrentEventFormSidebarPanel.module.scss";

interface EditCurrentEventFormSidebarPanelContentProps {
  eventId: string | null;
  form: EditFormItem;
  isOpen: boolean;
  onClose: () => void;
  onExited: () => void;
}

const EditCurrentEventFormSidebarPanelContent: React.FC<
  EditCurrentEventFormSidebarPanelContentProps
> = ({ eventId, form, isOpen, onClose, onExited }) => {
  const { topOffset } = useScreenSidePanel();
  const { methods, submit, isSubmitting } = useEditEventFormBehavior({
    eventId,
    form,
    onDone: onClose,
  });

  // Ver comentário equivalente em EditCurrentEventProjectSidebarPanel —
  // mesmo padrão: anuncia enquanto o painel está aberto, encerra no
  // fechamento (não no fim da animação de saída).
  const { announceStart, announceStop } = useResourcesCollaboration();
  useEffect(() => {
    if (!isOpen) return;
    announceStart("form-field", form.id, "info");
    return () => announceStop(form.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, form.id]);

  return (
    <RetractableSidebar
      open={isOpen}
      onClose={onClose}
      onExited={onExited}
      mode="default"
      overlayBelow="laptopLarge"
      topOffset={topOffset}
      title="Editar informações"
      subtitle="Atualize os dados básicos desse formulário."
      icon={LuClipboardList}
      panelClassName={styles.customPanel}
      footer={
        <Button type="button" onClick={methods.handleSubmit(submit)} loading={isSubmitting}>
          Salvar
        </Button>
      }
    >
      <BaseForm methods={methods} onSubmit={submit}>
        <div className={styles.fields}>
          <EventFormBasicInfoFields formId={form.id} />
          <EventFormSettingsFields formId={form.id} />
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

const EditCurrentEventFormSidebarPanel: React.FC = () => {
  const { isOpen, form, close, onExited } = useEditEventFormDetail();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  if (!form) return null;

  return (
    <EditCurrentEventFormSidebarPanelContent
      key={form.id}
      eventId={eventId}
      form={form}
      isOpen={isOpen}
      onClose={close}
      onExited={onExited}
    />
  );
};

export default EditCurrentEventFormSidebarPanel;
