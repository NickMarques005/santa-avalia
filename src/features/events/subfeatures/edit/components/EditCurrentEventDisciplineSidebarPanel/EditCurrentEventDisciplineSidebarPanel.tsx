import React, { useEffect } from "react";
import { LuBookOpen } from "react-icons/lu";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import EditDisciplinePanelContent from "@/features/disciplines/components/EditDisciplinePanelContent";
import { useScreenSidePanel } from "@/shared/components/composition/screen/ScreenSidePanel";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventDisciplineDetail } from "@/features/events/subfeatures/edit/contexts/EditEventDisciplineDetailContext";
import { useResourcesCollaboration } from "@/features/events/subfeatures/edit/contexts/ResourcesCollaborationContext";
import { useEditEventDisciplineBehavior } from "@/features/disciplines/hooks/useEditEventDisciplineBehavior";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import styles from "./EditCurrentEventDisciplineSidebarPanel.module.scss";

interface EditCurrentEventDisciplineSidebarPanelContentProps {
  eventId: string | null;
  discipline: EditDisciplineItem;
  isOpen: boolean;
  onClose: () => void;
  onExited: () => void;
}

const EditCurrentEventDisciplineSidebarPanelContent: React.FC<
  EditCurrentEventDisciplineSidebarPanelContentProps
> = ({ eventId, discipline, isOpen, onClose, onExited }) => {
  const { topOffset } = useScreenSidePanel();
  const { methods, submit, isSubmitting } = useEditEventDisciplineBehavior({
    eventId,
    discipline,
    onDone: onClose,
  });

  // Ver comentário equivalente em EditCurrentEventProjectSidebarPanel —
  // mesmo padrão: anuncia enquanto o painel está aberto, encerra no
  // fechamento (não no fim da animação de saída).
  const { announceStart, announceStop } = useResourcesCollaboration();
  useEffect(() => {
    if (!isOpen) return;
    announceStart("discipline-field", discipline.id, "info");
    return () => announceStop(discipline.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, discipline.id]);

  return (
    <RetractableSidebar
      open={isOpen}
      onClose={onClose}
      onExited={onExited}
      mode="default"
      overlayBelow="laptopLarge"
      topOffset={topOffset}
      title="Editar disciplina"
      subtitle="Atualize os dados dessa disciplina."
      icon={LuBookOpen}
      panelClassName={styles.customPanel}
      footer={
        <Button
          type="button"
          onClick={methods.handleSubmit(submit)}
          loading={isSubmitting}
        >
          Salvar
        </Button>
      }
    >
      <BaseForm methods={methods} onSubmit={submit}>
        <EditDisciplinePanelContent discipline={discipline} />
      </BaseForm>
    </RetractableSidebar>
  );
};

const EditCurrentEventDisciplineSidebarPanel: React.FC = () => {
  const { isOpen, discipline, close, onExited } =
    useEditEventDisciplineDetail();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  if (!discipline) return null;

  return (
    <EditCurrentEventDisciplineSidebarPanelContent
      key={discipline.id}
      eventId={eventId}
      discipline={discipline}
      isOpen={isOpen}
      onClose={close}
      onExited={onExited}
    />
  );
};

export default EditCurrentEventDisciplineSidebarPanel;
