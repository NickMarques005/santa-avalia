import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PRESENTATION_ENDPOINTS, PROJECT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { ImportProjectItem } from "@/features/projects/helpers/import/projectCsvImport";
import { useInvalidatePresentation } from "@/features/presentations/services/presentation.api";

/** = ImportProjectsResult do backend; `index` é a posição no `items` enviado. */
export interface ImportProjectsResult {
  created: { index: number; id: string; name: string }[];
  skipped: { index: number; name: string; reason: string }[];
  createdDisciplines: string[];
}

export function useImportEventProjects() {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<ImportProjectsResult>, { eventId: string; items: ImportProjectItem[] }>({
    requestConfig: ({ eventId, items }) => ({ endpoint: PROJECT_ENDPOINTS.IMPORT(eventId), method: "POST", data: { items } }),
    retry: false,
    onSuccess: (_r, { eventId }) => {
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "projects"] });
      queryClient.invalidateQueries({ queryKey: ["events", eventId, "disciplines"] });
    },
  });
}

export function useImportPresentationProjects() {
  const invalidate = useInvalidatePresentation();
  return useRequestMutation<Response<ImportProjectsResult>, { presentationId: string; items: ImportProjectItem[] }>({
    requestConfig: ({ presentationId, items }) => ({
      endpoint: PRESENTATION_ENDPOINTS.PROJECTS_IMPORT(presentationId),
      method: "POST",
      data: { items },
    }),
    retry: false,
    onSuccess: (_r, { presentationId }) => invalidate(presentationId),
  });
}
