import { MakeRequestOptions } from "@/resources/api/MakeRequest";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

export function useGetTemplateDisciplineById(id?: string, enabled = true) {
  return useRequestQuery<TemplateDiscipline>(
    ["template-discipline", id],
    {
      endpoint: id ? TEMPLATE_DISCIPLINE_ENDPOINTS.GET_BY_ID(id) : TEMPLATE_DISCIPLINE_ENDPOINTS.LIST,
      method: "GET",
    } as MakeRequestOptions,
    {
      enabled: !!id && enabled,
      retry: 1,
      // A API retorna { success, message, data } — extrai só o `data`.
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as unknown as { data: TemplateDiscipline }).data;
        }
        return raw as TemplateDiscipline;
      },
    }
  );
}