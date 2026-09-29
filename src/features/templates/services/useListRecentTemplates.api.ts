import { MakeRequestOptions } from "@/resources/api/MakeRequest";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { TEMPLATE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { RawRecentTemplateItem } from "@/features/templates/helpers/mapRecentTemplateToBaseItem.helper";

// GET templates/recent — feed combinado (FormTemplate + TemplateDiscipline)
// por lastUsedAt, já cortado em `limit` (teto 25) pelo backend. Usado pelo
// slider "Usados recentemente" da biblioteca (RecentlyUsedTemplatesSlider).
export function useListRecentTemplates(limit = 25, enabled = true) {
  return useRequestQuery<RawRecentTemplateItem[]>(
    ["templates", "recent", limit],
    {
      endpoint: TEMPLATE_ENDPOINTS.RECENT,
      method: "GET",
      queryParams: { limit },
    } as MakeRequestOptions,
    {
      enabled,
      staleTime: 1000 * 60 * 2,
      select: (raw) => {
        if (raw && typeof raw === "object" && "data" in raw) {
          return (raw as unknown as { data: RawRecentTemplateItem[] }).data;
        }
        return raw as RawRecentTemplateItem[];
      },
    },
  );
}

export default useListRecentTemplates;
