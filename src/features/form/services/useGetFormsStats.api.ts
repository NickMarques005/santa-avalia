import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { FormsStats } from "@/features/form/types/form.item.types";

const DEFAULT_STATS: FormsStats = {
  publishedCount: 0,
  draftsCount: 0,
  archivedCount: 0,
  totalResponsesCount: 0,
};

// GET forms/stats — banner da FormsOverviewPage ("Meus Formulários").
// Escopado ao usuário autenticado (publicados/rascunhos/arquivados dos
// forms `single` que ele possui + `event` dos eventos em que é membro) —
// não depende da aba Todos/Individuais/De Projeto selecionada, mas também
// não é mais "todos os forms do app" (ver FormsStats).
//
// `useRequestQuery` devolve o envelope cru da API (`{success, message,
// data}`), não o objeto de stats direto (mesmo padrão de
// useGetUserManagementStats/Response<T>) — por isso o tipo aqui é
// `Response<FormsStats>` e o merge abaixo lê `query.data?.data`, nunca
// `query.data` puro (que só tem `success`/`message`/`data`, nenhum dos
// campos de FormsStats no nível raiz).
export function useGetFormsStats() {
  const query = useRequestQuery<Response<FormsStats>>(
    ["forms", "stats"],
    {
      endpoint: MY_FORM_ENDPOINTS.GET_FORMS_STATS,
      method: "GET",
    },
    { staleTime: 1000 * 60 * 2 },
  );

  // Merge por campo (não só `query.data?.data ?? DEFAULT_STATS`) — se a
  // resposta do backend vier com algum campo faltando/nome diferente do
  // esperado, aquele campo específico cai pra 0 em vez de `undefined` (que
  // os cards renderizavam em branco, e o banner do Form Builder via
  // `String(undefined)` como o texto literal "undefined" — ver
  // FormBuilderOverviewBanner).
  return { ...query, data: { ...DEFAULT_STATS, ...query.data?.data } };
}

export default useGetFormsStats;
