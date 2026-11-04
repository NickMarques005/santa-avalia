import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { FormsOverview } from "@/features/form/types/form.item.types";

const EMPTY_OVERVIEW: FormsOverview = {
  forms: { published: 0, drafts: 0, archived: 0, closed: 0, total: 0, publishedThisWeek: 0 },
  responses: { total: 0, periodDays: 14, currentPeriod: 0, previousPeriod: 0, daily: Array(14).fill(0) },
  responseRate: { percent: null, deltaPoints: null },
  attention: { total: 0, withoutResponses: 0, staleDrafts: 0, staleDraftDays: 14 },
};

// GET forms/overview — painel da FormsOverviewPage ("Meus Formulários"): KPIs,
// barra de status e "precisam de atenção". Escopado ao usuário autenticado e
// independente da aba Todos/Individuais/De Projeto.
// `useRequestQuery` devolve o envelope cru (`{success, message, data}`), por isso
// `Response<FormsOverview>` e a leitura em `query.data?.data`; antes da primeira
// carga (ou em erro) `overview` cai no estado vazio em vez de `undefined`.
export function useGetFormsOverview() {
  const query = useRequestQuery<Response<FormsOverview>>(
    ["forms", "overview"],
    {
      endpoint: MY_FORM_ENDPOINTS.GET_FORMS_OVERVIEW,
      method: "GET",
    },
    { staleTime: 1000 * 60 * 2 },
  );

  return { ...query, overview: query.data?.data ?? EMPTY_OVERVIEW };
}

export default useGetFormsOverview;
