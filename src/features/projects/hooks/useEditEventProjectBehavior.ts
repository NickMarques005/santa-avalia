import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdateEventProject } from "@/features/projects/services/useUpdateEventProject.api";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import {
  projectBasicFieldsSchema,
  ProjectBasicFieldsValues,
} from "@/features/projects/constants/projectFieldsSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseEditEventProjectBehaviorParams {
  eventId: string | null;
  project: EditProjectItem;
  onDone: () => void;
}

// Edição de "informações básicas" de 1 projeto já existente (nome/
// descrição/equipe) — sempre livre, mesmo com isPublished: true (RDN
// Projetos seção 2, mudanças de baixo risco). disciplineIds NÃO entra
// aqui, é o painel separado "Anexar Disciplinas".
export function useEditEventProjectBehavior({
  eventId,
  project,
  onDone,
}: UseEditEventProjectBehaviorParams) {
  const { success, error } = useRequestToast();
  const updateMutation = useUpdateEventProject();

  const buildDefaultValues = (p: EditProjectItem): ProjectBasicFieldsValues => ({
    name: p.name,
    description: p.description ?? "",
    avatarUrl: p.avatarUrl ?? undefined,
    image: null,
    groupMembers: p.groupMembers,
  });

  const methods = useForm<ProjectBasicFieldsValues>({
    resolver: zodResolver(projectBasicFieldsSchema),
    mode: "onBlur",
    defaultValues: buildDefaultValues(project),
  });

  // Reseta o form se os dados do MESMO projeto forem atualizados enquanto
  // o painel está aberto (ex: refetch em background) — mesmo motivo do
  // equivalente em useEditEventFormBehavior.
  useEffect(() => {
    methods.reset(buildDefaultValues(project));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project.id, project.updatedAt]);

  const submit = async (values: ProjectBasicFieldsValues) => {
    if (!eventId) return;
    try {
      await updateMutation.mutateAsync({
        eventId,
        projectId: project.id,
        payload: {
          name: values.name.trim(),
          description: values.description?.trim() || undefined,
          avatarUrl: values.avatarUrl ?? undefined,
          image: values.image,
          groupMembers: values.groupMembers,
        },
      });
      success(`As alterações em ${values.name.trim()} foram salvas`, "Projeto atualizado com sucesso");
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar o projeto."));
    }
  };

  return {
    methods,
    isSubmitting: updateMutation.isPending,
    submit,
  };
}

export default useEditEventProjectBehavior;
