import React, { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { LuBookOpen, LuPlus } from "react-icons/lu";
import { TbFolderPlus } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import FloatingPanelWrapper from "@/shared/components/overlay/floating-panel/FloatingPanelWrapper";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useProjectEditLock } from "@/features/events/hooks/useProjectEditLock";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import RequiredBadge from "@/shared/components/composition/label/RequiredBadge";
import FormField from "@/shared/components/form/FormField";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import ProjectBasicFieldsForm from "@/features/projects/components/ProjectBasicFieldsForm";
import ProjectGroupMembersField, {
  ProjectGroupMembersFieldHandle,
} from "@/features/projects/components/ProjectGroupMembersField";
import EditProjectMemberPanelSidebar from "@/features/projects/components/EditProjectMemberPanelSidebar";
import { ProjectGroupMemberFieldValue } from "@/features/projects/constants/projectFieldsSchema";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventCreateProject } from "@/features/events/subfeatures/edit/contexts/EditEventCreateProjectContext";
import { useCreateEventProjectBehavior } from "@/features/projects/hooks/useCreateEventProjectBehavior";
import { useImperativeRef } from "@/shared/hooks/ref/useImperativeRef";
import styles from "./CreateEventProjectFloatingPanel.module.scss";

interface CreateProjectPanelBodyProps {
  eventId: string | null;
  isEventPublished: boolean;
  onClose: () => void;
}

// expõe o pedido de fechamento (com confirmação de alterações não salvas)
// para o painel pai, que precisa dele tanto no clique fora quanto no Esc
export type CreateProjectPanelBodyHandle = {
  requestClose: () => void;
};

const CreateProjectPanelBody = forwardRef<
  CreateProjectPanelBodyHandle,
  CreateProjectPanelBodyProps
>(({ eventId, isEventPublished, onClose }, ref) => {
  const { methods, submit, onInvalid, isSubmitting, disciplines, requestClose } =
    useCreateEventProjectBehavior({
      eventId,
      isEventPublished,
      onClose,
    });

  useImperativeHandle(ref, () => ({ requestClose }), [requestClose]);
  const { lockReason } = useProjectEditLock();

  const membersFieldRef = useRef<ProjectGroupMembersFieldHandle>(null);
  const [editingMember, setEditingMember] = useState<{
    index: number;
    member: ProjectGroupMemberFieldValue;
  } | null>(null);

  const handleEditMember = (index: number, member: ProjectGroupMemberFieldValue) => {
    setEditingMember({ index, member });
  };

  const handleCommitMember = (values: ProjectGroupMemberFieldValue) => {
    if (!editingMember) return;
    membersFieldRef.current?.updateMember(editingMember.index, values);
  };

  return (
    <BaseForm methods={methods} onSubmit={submit} className={styles.form}>
      <FloatingPanelHeader
        title="Novo projeto"
        icon={TbFolderPlus}
        subtitle="Crie um projeto e defina sua equipe."
        onClose={requestClose}
      />

      <FloatingPanelWrapper
        overlay={
          <EditProjectMemberPanelSidebar
            open={!!editingMember}
            onClose={() => setEditingMember(null)}
            member={editingMember?.member ?? null}
            onCommit={handleCommitMember}
          />
        }
      >
        <FloatingPanelContent>
          {lockReason && <InfoMessage dismissible={false} variant="warning" title="Edição de projetos travada" description={lockReason} />}
          <CustomWrapper fullHeight={false}>
            <ContentSection
              title="Informações básicas"
              description="Nome, imagem e descrição do projeto."
            >
              <ProjectBasicFieldsForm />
            </ContentSection>
          </CustomWrapper>

          <CustomWrapper fullHeight={false}>
            <ContentSection
              title="Equipe"
              description="Adicione os integrantes do grupo — clique em um membro salvo para editá-lo."
              headerSmallContent={<RequiredBadge />}
            >
              <ProjectGroupMembersField
                ref={membersFieldRef}
                onEditMember={handleEditMember}
                selectedIndex={editingMember?.index ?? null}
              />
            </ContentSection>
          </CustomWrapper>

          {disciplines.length > 0 && (
            <CustomWrapper fullHeight={false}>
              <ContentSection
                title="Disciplinas"
                description="Selecione as disciplinas relacionadas a esse projeto (opcional)."
              >
                <FormField name="disciplineIds" controller>
                  {({ field }) => {
                    const selected: string[] =
                      (field?.value as string[] | undefined) ?? [];
                    const toggle = (id: string) => {
                      const next = selected.includes(id)
                        ? selected.filter((s) => s !== id)
                        : [...selected, id];
                      field?.onChange(next);
                    };
                    return (
                      <div className={styles.disciplineList}>
                        {disciplines.map((discipline) => (
                          <CheckboxRow
                            key={discipline.id}
                            id={`create-project-discipline-${discipline.id}`}
                            label={discipline.name}
                            checked={selected.includes(discipline.id)}
                            onChange={() => toggle(discipline.id)}
                            avatarUrl={discipline.avatarUrl}
                            avatarFallbackIcon={LuBookOpen}
                          />
                        ))}
                      </div>
                    );
                  }}
                </FormField>
              </ContentSection>
            </CustomWrapper>
          )}
        </FloatingPanelContent>
      </FloatingPanelWrapper>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={requestClose}
        >
          Cancelar
        </Button>
        <Button
          leftIcon={LuPlus}
          onClick={methods.handleSubmit(submit, onInvalid)}
          loading={isSubmitting}
          disabled={!!lockReason}
        >
          Criar projeto
        </Button>
      </FloatingPanelFooter>
    </BaseForm>
  );
});

CreateProjectPanelBody.displayName = "CreateProjectPanelBody";

const CreateEventProjectFloatingPanel: React.FC = () => {
  const { isOpen, close } = useEditEventCreateProject();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const { ref: bodyRef, call } =
    useImperativeRef<CreateProjectPanelBodyHandle>();

  const handlePanelCloseRequested = () => call("requestClose");

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handlePanelCloseRequested}
      height="100%"
      overflow="hidden"
    >
      <CreateProjectPanelBody
        ref={bodyRef}
        eventId={eventId}
        isEventPublished={currentEvent?.event?.isPublished ?? false}
        onClose={close}
      />
    </BaseFloatingPanel>
  );
};

export default CreateEventProjectFloatingPanel;
