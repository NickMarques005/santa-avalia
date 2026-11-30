import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import type { AcademicResponsible } from "@/shared/types/discipline/discipline.types";

export interface CreateEventDisciplineDto {
  name: string;
  description?: string;
  academicResponsibles?: AcademicResponsible[];
  image?: { url: string; imageId: string | null } | null;
  avatarUrl?: string;
  // presente quando a disciplina foi configurada a partir de um template —
  // backend registra a linhagem (usageCount/versão/snapshot), ver discipline.dto.ts
  templateId?: string;
}

export interface CreateEventDisciplineVars {
  eventId: string;
  payload: CreateEventDisciplineDto;
}

export function useCreateEventDiscipline() {
  const queryClient = useQueryClient();

  return useRequestMutation<EditDisciplineItem, CreateEventDisciplineVars>({
    requestConfig: ({ eventId, payload }) => ({
      endpoint: DISCIPLINE_ENDPOINTS.CREATE(eventId),
      method: "POST",
      data: payload,
    }),
    onSuccess: (_data, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "disciplines"] });
    },
  });
}

export default useCreateEventDiscipline;
