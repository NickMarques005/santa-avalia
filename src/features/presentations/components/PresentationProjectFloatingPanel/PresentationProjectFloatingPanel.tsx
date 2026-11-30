import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LuGraduationCap, LuPlus, LuSave } from "react-icons/lu";
import { TbFolderPlus } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import FloatingPanelWrapper from "@/shared/components/overlay/floating-panel/FloatingPanelWrapper";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import RequiredBadge from "@/shared/components/composition/label/RequiredBadge";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import ProjectBasicFieldsForm from "@/features/projects/components/ProjectBasicFieldsForm";
import ProjectGroupMembersField, { ProjectGroupMembersFieldHandle } from "@/features/projects/components/ProjectGroupMembersField";
import EditProjectMemberPanelSidebar from "@/features/projects/components/EditProjectMemberPanelSidebar";
import {
  DEFAULT_PROJECT_BASIC_FIELDS,
  ProjectBasicFieldsValues,
  ProjectGroupMemberFieldValue,
  projectBasicFieldsSchema,
} from "@/features/projects/constants/projectFieldsSchema";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useSavePresentationProject } from "@/features/presentations/services/presentation.api";
import type { PresentationProject } from "@/features/presentations/types/presentation.types";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

interface PresentationProjectFloatingPanelProps {
  presentationId: string;
  isOpen: boolean;
  /** Projeto em edição; ausente = criar. */
  project?: PresentationProject | null;
  /** Disciplinas da apresentação que o projeto pode receber. */
  disciplines: EditDisciplineItem[];
  onClose: () => void;
}

const toFormValues = (project?: PresentationProject | null): ProjectBasicFieldsValues =>
  project
    ? {
        name: project.name,
        description: project.description ?? "",
        avatarUrl: project.image?.url,
        image: project.image ?? null,
        groupMembers: (project.groupMembers ?? []).map((m, i) => ({ ...m, id: `member-${i}` })),
      }
    : DEFAULT_PROJECT_BASIC_FIELDS;

// Mesmos campos do projeto de evento (nome, imagem, descrição, equipe, disciplinas) — as disciplinas
// vêm da própria apresentação.
const PresentationProjectFloatingPanel: React.FC<PresentationProjectFloatingPanelProps> = ({
  presentationId,
  isOpen,
  project,
  disciplines,
  onClose,
}) => {
  const methods = useForm<ProjectBasicFieldsValues>({
    resolver: zodResolver(projectBasicFieldsSchema),
    mode: "onBlur",
    defaultValues: toFormValues(project),
  });
  const membersFieldRef = useRef<ProjectGroupMembersFieldHandle>(null);
  const [editingMember, setEditingMember] = useState<{ index: number; member: ProjectGroupMemberFieldValue } | null>(null);
  const [disciplineIds, setDisciplineIds] = useState<string[]>([]);
  const saveMutation = useSavePresentationProject();
  const { success, error } = useRequestToast();

  useEffect(() => {
    if (!isOpen) return;
    methods.reset(toFormValues(project));
    setDisciplineIds(project?.disciplineIds ?? []);
  }, [isOpen, project, methods]);

  const submit = async (values: ProjectBasicFieldsValues) => {
    try {
      await saveMutation.mutateAsync({
        presentationId,
        projectId: project?.id,
        payload: {
          name: values.name.trim(),
          description: values.description?.trim() || null,
          image: values.image?.url && values.image.imageId ? { url: values.image.url, imageId: values.image.imageId } : null,
          groupMembers: values.groupMembers.map(({ name, email, ra, isLeader }) => ({
            name,
            email: email || null,
            ra: ra || null,
            isLeader: !!isLeader,
          })),
          disciplineIds,
        },
      });
      success(project ? "As alterações foram salvas." : "Agora vincule um formulário a ele.", project ? "Projeto atualizado" : "Projeto criado");
      onClose();
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível salvar o projeto.");
    }
  };

  const onInvalid = () => {
    const first = Object.values(methods.formState.errors)[0] as { message?: string } | undefined;
    error(first?.message || "Verifique os campos obrigatórios antes de continuar.");
  };

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} height="100%" overflow="hidden">
      <BaseForm methods={methods} onSubmit={submit} fill>
        <FloatingPanelHeader
          title={project ? "Editar projeto" : "Novo projeto"}
          icon={TbFolderPlus}
          subtitle="Nome, imagem, descrição e a equipe que vai apresentar."
          onClose={onClose}
        />
        <FloatingPanelWrapper
          overlay={
            <EditProjectMemberPanelSidebar
              open={!!editingMember}
              onClose={() => setEditingMember(null)}
              member={editingMember?.member ?? null}
              onCommit={(values) => editingMember && membersFieldRef.current?.updateMember(editingMember.index, values)}
            />
          }
        >
          <FloatingPanelContent>
            <CustomWrapper fullHeight={false}>
              <ContentSection title="Informações básicas" description="Nome, imagem e descrição do projeto.">
                <ProjectBasicFieldsForm
                  projectId={project?.id}
                  initialAvatarUrl={project?.image?.url ?? null}
                  initialImageId={project?.image?.imageId ?? null}
                />
              </ContentSection>
            </CustomWrapper>
            <CustomWrapper fullHeight={false}>
              <ContentSection
                title="Equipe"
                description="Integrantes do grupo — clique em um membro salvo para editá-lo."
                headerSmallContent={<RequiredBadge />}
              >
                <ProjectGroupMembersField
                  ref={membersFieldRef}
                  onEditMember={(index, member) => setEditingMember({ index, member })}
                  selectedIndex={editingMember?.index ?? null}
                />
              </ContentSection>
            </CustomWrapper>
            {disciplines.length > 0 && (
              <CustomWrapper fullHeight={false}>
                <ContentSection title="Disciplinas" description="Disciplinas da apresentação a que esse projeto pertence (opcional).">
                  {disciplines.map((discipline) => (
                    <CheckboxRow
                      key={discipline.id}
                      id={`presentation-project-discipline-${discipline.id}`}
                      label={discipline.name}
                      checked={disciplineIds.includes(discipline.id)}
                      onChange={() =>
                        setDisciplineIds((prev) =>
                          prev.includes(discipline.id) ? prev.filter((id) => id !== discipline.id) : [...prev, discipline.id],
                        )
                      }
                      avatarUrl={discipline.avatarUrl ?? discipline.image?.url ?? undefined}
                      avatarFallbackIcon={LuGraduationCap}
                    />
                  ))}
                </ContentSection>
              </CustomWrapper>
            )}
          </FloatingPanelContent>
        </FloatingPanelWrapper>
        <FloatingPanelFooter>
          <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            leftIcon={project ? LuSave : LuPlus}
            onClick={methods.handleSubmit(submit, onInvalid)}
            loading={saveMutation.isPending}
          >
            {project ? "Salvar" : "Criar projeto"}
          </Button>
        </FloatingPanelFooter>
      </BaseForm>
    </BaseFloatingPanel>
  );
};

export default PresentationProjectFloatingPanel;
