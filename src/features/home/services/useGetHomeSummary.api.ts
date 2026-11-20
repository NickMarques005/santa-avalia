import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { HOME_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { HomeSummary } from "../types/home-summary.types";

// GET home/summary — topo do Home (slider de eventos em andamento + cards de números).
export function useGetHomeSummary() {
  return useRequestQuery<Response<HomeSummary>, HomeSummary | undefined>(
    ["home", "summary"],
    { endpoint: HOME_ENDPOINTS.SUMMARY },
    { staleTime: 1000 * 60, select: (res) => res.data },
  );
}
