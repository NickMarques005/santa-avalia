import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LuUsers } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdateEventProject } from "@/features/projects/services/useUpdateEventProject.api";
import ProjectGroupMembersField from "@/features/projects/components/ProjectGroupMembersField";
import { useResourcesCollaboration } from "@/features/events/subfeatures/edit/contexts/ResourcesCollaborationContext";
import {
  projectBasicFieldsSchema,
  ProjectBasicFieldsValues,
} from "@/features/projects/constants/projectFieldsSchema";
import { EditProjectTeamFloatingPanelProps } from "./types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

const EditProjectTeamFloatingPanel: React.FC<
  EditProjectTeamFloatingPanelProps
> = ({ isOpen, onClose, eventId, project }) => {
  const { success, error } = useRequestToast();
  const updateMutation = useUpdateEventProject();

  const buildDefaultValues = (): ProjectBasicFieldsValues => ({
    name: project.name,
    description: project.description ?? "",
    avatarUrl: project.avatarUrl ?? undefined,
    image: null,
    groupMembers: project.groupMembers,
  });

  const methods = useForm<ProjectBasicFieldsValues>({
    resolver: zodResolver(projectBasicFieldsSchema),
    mode: "onBlur",
    defaultValues: buildDefaultValues(),
  });

  useEffect(() => {
    if (isOpen) methods.reset(buildDefaultValues());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, project.id]);

  const { announceStart, announceStop } = useResourcesCollaboration();
  useEffect(() => {
    if (!isOpen) return;
    announceStart("project-field", project.id, "team");
    return () => announceStop(project.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, project.id]);

  const submit = async (values: ProjectBasicFieldsValues) => {
    if (!eventId) return;
    try {
      await updateMutation.mutateAsync({
        eventId,
        projectId: project.id,
        payload: { groupMembers: values.groupMembers },
      });
      success(`A equipe de ${project.name} foi atualizada`, "Equipe atualizada com sucesso");
      onClose();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar a equipe."));
    }
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={updateMutation.isPending ? undefined : onClose}
      height="100%"
      size="sm"
      overflow="hidden"
    >
      <FloatingPanelHeader
        title="Editar equipe"
        icon={LuUsers}
        subtitle={`Atualize os membros da equipe de "${project.name}".`}
        onClose={onClose}
        actionsDisabled={updateMutation.isPending}
      />

      <FloatingPanelContent>
        <BaseForm methods={methods} onSubmit={submit}>
          <ProjectGroupMembersField />
        </BaseForm>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={onClose}
          disabled={updateMutation.isPending}
        >
          Cancelar
        </Button>
        <Button
          type="button"
          onClick={methods.handleSubmit(submit)}
          loading={updateMutation.isPending}
        >
          Salvar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default EditProjectTeamFloatingPanel;
