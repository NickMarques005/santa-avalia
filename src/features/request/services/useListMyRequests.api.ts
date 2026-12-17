import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { REQUEST_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import { RequestData } from "@/shared/types/request/request.types";

type Data = Response<RequestData[]>;

// Mesmo cliente das outras queries (URL via fullApiServerUrl, cookies e tratamento de erro do makeRequest).
export function useListMyRequests(enabled = true) {
  return useRequestQuery<Data>(
    ["requests", "my"],
    { endpoint: REQUEST_ENDPOINTS.LIST_MY },
    { enabled, staleTime: 1000 * 60 * 2 },
  );
}
