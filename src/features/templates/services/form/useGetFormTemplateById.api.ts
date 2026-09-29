import { MakeRequestOptions } from "@/resources/api/MakeRequest";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { FormTemplate } from "@/features/templates/types/template-form.types";

export function useGetFormTemplateById(id?: string, enabled = true) {
  return useRequestQuery<FormTemplate>(
    ["template-form", id],
    {
      endpoint: id ? TEMPLATE_FORM_ENDPOINTS.GET_BY_ID(id) : TEMPLATE_FORM_ENDPOINTS.LIST,
      method: "GET",
    } as MakeRequestOptions,
    {
      enabled: !!id && enabled,
      retry: 1,
      // Se a API retorna { success, message, data }, aqui a gente extrai apenas o `data`.
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as unknown as { data: FormTemplate }).data;
        }
        return raw as FormTemplate;
      },
    },
  );
}
