import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVALUATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { MyEvaluationsSection } from "@/features/evaluations/types/my-evaluations-section.types";
import { MY_EVALUATIONS_KEY } from "./evaluationQueryKeys";

// GET evaluations/mine/section — topo de "Minhas Avaliações". A chave fica sob `MY_EVALUATIONS_KEY`, então o envio
// e o socket (`evaluation:updated`) que invalidam a lista invalidam esta seção junto; o refetch a cada minuto pega a
// virada por relógio (a janela da sessão abre/fecha sem nenhum evento).
export function useGetMyEvaluationsSection() {
  const query = useRequestQuery<Response<MyEvaluationsSection>>(
    [...MY_EVALUATIONS_KEY, "section"],
    { endpoint: EVALUATION_ENDPOINTS.LIST_MINE_SECTION, method: "GET" },
    { staleTime: 1000 * 30, refetchInterval: 60_000, refetchOnWindowFocus: true },
  );

  return { ...query, section: query.data?.data ?? null };
}
