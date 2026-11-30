import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import {
  applyOptimisticListPatch,
  rollbackOptimisticListPatch,
  OptimisticListPatchContext,
} from "@/resources/api/optimisticUpdate";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import type { UpdateProjectDto } from "@/features/projects/types/project.dto.types";

export interface UpdateEventProjectVars {
  eventId: string;
  projectId: string;
  payload: UpdateProjectDto;
}

// payload usa `image` (dto do backend), o item de lista expõe `avatarUrl`
// (computado pelo backend a partir de image.url) — mapeia um pro outro pra
// patch otimista, os demais campos batem 1:1.
function toProjectPatch(payload: UpdateProjectDto): Partial<EditProjectItem> {
  const patch: Partial<EditProjectItem> = {};
  if (payload.name !== undefined) patch.name = payload.name;
  if (payload.description !== undefined) patch.description = payload.description;
  if (payload.groupMembers !== undefined) patch.groupMembers = payload.groupMembers;
  if (payload.disciplineIds !== undefined) patch.disciplineIds = payload.disciplineIds;
  if (payload.submissionDate !== undefined) patch.submissionDate = payload.submissionDate;
  if (payload.image !== undefined) patch.avatarUrl = payload.image?.url ?? undefined;
  return patch;
}

// Cobre edição de info básica (nome/descrição/groupMembers) E o array
// disciplineIds completo (usado pelo painel "Anexar Disciplinas") — mesma
// mutation, payloads diferentes.
export function useUpdateEventProject() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    EditProjectItem,
    Error,
    UpdateEventProjectVars,
    OptimisticListPatchContext<EditProjectItem>
  >({
    requestConfig: ({ eventId, projectId, payload }) => ({
      endpoint: PROJECT_ENDPOINTS.UPDATE(eventId, projectId),
      method: "PATCH",
      data: payload,
    }),
    onMutate: ({ eventId, projectId, payload }) =>
      applyOptimisticListPatch<EditProjectItem>({
        queryClient,
        listKey: ["events", eventId, "projects"],
        itemId: projectId,
        patch: toProjectPatch(payload),
      }),
    onError: (_err, _vars, ctx) => rollbackOptimisticListPatch(queryClient, ctx),
    onSuccess: (_data, { eventId, projectId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects", projectId] });
    },
  });
}

export default useUpdateEventProject;
