import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Form } from "@/features/form/types/form.types";

// GET forms/view/:viewToken — requer autenticação, somente leitura,
// disponível em qualquer status (RDN-3M §6). Mesmo shape de `Form` do
// GET /forms/:id normal.
export function useGetFormByViewToken(viewToken: string | null) {
  return useRequestQuery<Form | null>(
    ["forms", "view", viewToken ?? ""],
    {
      endpoint: viewToken ? MY_FORM_ENDPOINTS.GET_BY_VIEW_TOKEN(viewToken) : "",
      method: "GET",
    },
    {
      enabled: !!viewToken,
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as { data: Form | null }).data ?? null;
        }
        return (raw as Form | null) ?? null;
      },
    },
  );
}

export default useGetFormByViewToken;
