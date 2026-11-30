import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import {
  applyOptimisticListPatch,
  rollbackOptimisticListPatch,
  OptimisticListPatchContext,
} from "@/resources/api/optimisticUpdate";
import { DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import type { CreateEventDisciplineDto } from "./useCreateEventDiscipline.api";

export type UpdateEventDisciplineDto = Partial<CreateEventDisciplineDto>;

export interface UpdateEventDisciplineVars {
  eventId: string;
  disciplineId: string;
  payload: UpdateEventDisciplineDto;
}

function toDisciplinePatch(payload: UpdateEventDisciplineDto): Partial<EditDisciplineItem> {
  const patch: Partial<EditDisciplineItem> = {};
  if (payload.name !== undefined) patch.name = payload.name;
  if (payload.description !== undefined) patch.description = payload.description;
  if (payload.academicResponsibles !== undefined) patch.academicResponsibles = payload.academicResponsibles;
  if (payload.image !== undefined) {
    patch.avatarUrl = payload.image?.url ?? undefined;
  } else if (payload.avatarUrl !== undefined) {
    patch.avatarUrl = payload.avatarUrl;
  }
  return patch;
}

export function useUpdateEventDiscipline() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    EditDisciplineItem,
    Error,
    UpdateEventDisciplineVars,
    OptimisticListPatchContext<EditDisciplineItem>
  >({
    requestConfig: ({ eventId, disciplineId, payload }) => ({
      endpoint: DISCIPLINE_ENDPOINTS.UPDATE(eventId, disciplineId),
      method: "PATCH",
      data: payload,
    }),
    onMutate: ({ eventId, disciplineId, payload }) =>
      applyOptimisticListPatch<EditDisciplineItem>({
        queryClient,
        listKey: ["events", eventId, "disciplines"],
        itemId: disciplineId,
        patch: toDisciplinePatch(payload),
      }),
    onError: (_err, _vars, ctx) => rollbackOptimisticListPatch(queryClient, ctx),
    onSuccess: (_data, { eventId, disciplineId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "disciplines"] });
      queryClient.invalidateQueries({
        queryKey: ["events", eventId, "disciplines", disciplineId],
      });
    },
  });
}

export default useUpdateEventDiscipline;
