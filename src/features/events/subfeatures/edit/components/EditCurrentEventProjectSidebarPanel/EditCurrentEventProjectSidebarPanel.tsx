import React, { useEffect } from "react";
import { LuFolderPen } from "react-icons/lu";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useProjectEditLock } from "@/features/events/hooks/useProjectEditLock";
import FieldGroup from "@/shared/components/composition/group/FieldGroup";
import ProjectBasicFieldsForm from "@/features/projects/components/ProjectBasicFieldsForm";
import ProjectGroupMembersField from "@/features/projects/components/ProjectGroupMembersField";
import { useScreenSidePanel } from "@/shared/components/composition/screen/ScreenSidePanel";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventProjectDetail } from "@/features/events/subfeatures/edit/contexts/EditEventProjectDetailContext";
import { useResourcesCollaboration } from "@/features/events/subfeatures/edit/contexts/ResourcesCollaborationContext";
import { useEditEventProjectBehavior } from "@/features/projects/hooks/useEditEventProjectBehavior";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import styles from "./EditCurrentEventProjectSidebarPanel.module.scss";

interface EditCurrentEventProjectSidebarPanelContentProps {
  eventId: string | null;
  project: EditProjectItem;
  isOpen: boolean;
  onClose: () => void;
  onExited: () => void;
}

const EditCurrentEventProjectSidebarPanelContent: React.FC<
  EditCurrentEventProjectSidebarPanelContentProps
> = ({ eventId, project, isOpen, onClose, onExited }) => {
  const { topOffset } = useScreenSidePanel();
  const { lockReason } = useProjectEditLock();
  const { methods, submit, isSubmitting } = useEditEventProjectBehavior({
    eventId,
    project,
    onDone: onClose,
  });

  // Presença de colaboração — anuncia enquanto o painel está aberto para
  // este projeto, encerra no fechamento (não no fim da animação de saída,
  // ver onExited/RetractableSidebar). Edição é all-or-nothing (um único
  // submit), por isso um sinal só de "info", sem indicador por campo (ver
  // RDN de Colaboração §4/item 5 do plano desta feature).
  const { announceStart, announceStop } = useResourcesCollaboration();
  useEffect(() => {
    if (!isOpen) return;
    announceStart("project-field", project.id, "info");
    return () => announceStop(project.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, project.id]);

  return (
    <RetractableSidebar
      open={isOpen}
      onClose={onClose}
      onExited={onExited}
      mode="default"
      overlayBelow="laptopLarge"
      topOffset={topOffset}
      title="Editar informações"
      subtitle="Atualize nome, descrição e equipe desse projeto."
      icon={LuFolderPen}
      panelClassName={styles.customPanel}
      footer={
        <Button type="button" onClick={methods.handleSubmit(submit)} loading={isSubmitting} disabled={!!lockReason}>
          Salvar
        </Button>
      }
    >
      <BaseForm methods={methods} onSubmit={submit}>
        {lockReason && <InfoMessage dismissible={false} variant="warning" title="Edição de projetos travada" description={lockReason} />}
        <ProjectBasicFieldsForm
          projectId={project.id}
          initialAvatarUrl={project.avatarUrl ?? null}
        />
        <FieldGroup label="Equipe" spacing="md">
          <ProjectGroupMembersField />
        </FieldGroup>
      </BaseForm>
    </RetractableSidebar>
  );
};

const EditCurrentEventProjectSidebarPanel: React.FC = () => {
  const { isOpen, project, close, onExited } = useEditEventProjectDetail();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  if (!project) return null;

  return (
    <EditCurrentEventProjectSidebarPanelContent
      key={project.id}
      eventId={eventId}
      project={project}
      isOpen={isOpen}
      onClose={close}
      onExited={onExited}
    />
  );
};

export default EditCurrentEventProjectSidebarPanel;
