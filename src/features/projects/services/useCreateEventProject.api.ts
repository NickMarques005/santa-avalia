import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import type { CreateProjectDto } from "@/features/projects/types/project.dto.types";

export interface CreateEventProjectVars {
  eventId: string;
  payload: CreateProjectDto;
}

export function useCreateEventProject() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditProjectItem, CreateEventProjectVars>({
    requestConfig: ({ eventId, payload }) => ({
      endpoint: PROJECT_ENDPOINTS.CREATE(eventId),
      method: "POST",
      data: payload,
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
    },
  });
}

export default useCreateEventProject;
