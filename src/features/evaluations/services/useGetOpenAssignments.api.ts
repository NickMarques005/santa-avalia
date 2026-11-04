import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { OpenAssignments } from "@/features/evaluations/types/open-assignment.types";
import { openAssignmentsKey } from "./evaluationQueryKeys";

// GET events/:id/open-assignments — o que o usuário (canGrade) pode começar a avaliar por conta própria. O refetch a
// cada minuto pega a virada por relógio (a sessão do vínculo abre sem nenhum evento) e as vagas que outros ocupam.
export function useGetOpenAssignments(eventId: string | null | undefined, enabled = true) {
  const query = useRequestQuery<Response<OpenAssignments>>(
    [...openAssignmentsKey(eventId ?? "")],
    { endpoint: EVALUATION_ENDPOINTS.OPEN_ASSIGNMENTS(eventId ?? ""), method: "GET" },
    { enabled: !!eventId && enabled, staleTime: 1000 * 30, refetchInterval: 60_000, refetchOnWindowFocus: true },
  );

  return { ...query, projects: query.data?.data?.projects ?? [] };
}
