import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { REQUEST_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import { RequestData } from "@/shared/types/features/request/request.types";

type Data = Response<RequestData[]>;

export function useListMyRequests(enabled = true): UseQueryResult<Data, Error> {
  return useQuery<Data, Error>({
    queryKey: ["requests", "my"],
    queryFn: async () => {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/${REQUEST_ENDPOINTS.LIST_MY}`,
        { credentials: "include" },
      );
      if (!res.ok) throw new Error("Erro ao buscar solicitações.");
      return res.json() as Promise<Data>;
    },
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}
