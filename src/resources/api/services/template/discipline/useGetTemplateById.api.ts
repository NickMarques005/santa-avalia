import { MakeRequestOptions } from "@/resources/api/MakeRequest";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { TemplateDiscipline } from "@/shared/types/features/template/template-discipline.types";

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
    }
  );
}