import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import {
  applyOptimisticListPatch,
  rollbackOptimisticListPatch,
  OptimisticListPatchContext,
} from "@/resources/api/optimisticUpdate";
import { FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { UpdateEventFormDto } from "@/shared/types/form/form.dto.types";

export interface UpdateEventFormVars {
  eventId: string;
  formId: string;
  payload: UpdateEventFormDto;
}

function toFormPatch(payload: UpdateEventFormDto): Partial<EditFormItem> {
  const patch: Partial<EditFormItem> = {};
  if (payload.title !== undefined) patch.title = payload.title;
  if (payload.description !== undefined) patch.description = payload.description;
  return patch;
}

export function useUpdateEventForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<
    EditFormItem,
    Error,
    UpdateEventFormVars,
    OptimisticListPatchContext<EditFormItem>
  >({
    requestConfig: ({ eventId, formId, payload }) => ({
      endpoint: FORM_ENDPOINTS.UPDATE(eventId, formId),
      method: "PATCH",
      data: payload,
    }),
    onMutate: ({ eventId, formId, payload }) =>
      applyOptimisticListPatch<EditFormItem>({
        queryClient,
        listKey: ["events", eventId, "forms"],
        itemId: formId,
        patch: toFormPatch(payload),
      }),
    onError: (_err, _vars, ctx) => rollbackOptimisticListPatch(queryClient, ctx),
    onSuccess: (_data, { eventId, formId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "forms", formId] });
    },
  });
}

export default useUpdateEventForm;
