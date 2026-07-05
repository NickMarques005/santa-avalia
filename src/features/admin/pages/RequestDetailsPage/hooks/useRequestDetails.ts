import { useGetAdminRequestById } from "@/resources/api/services/admin/requests/useGetAdminRequestById.api";
import { RequestData } from "@/shared/types/features/request/request.types";

interface UseRequestDetailsReturn {
  request: RequestData | null;
  isLoading: boolean;
  isFetching: boolean;
  isNotFound: boolean;
  refresh: () => void;
}

export function useRequestDetails(requestId: string): UseRequestDetailsReturn {
  const query = useGetAdminRequestById(requestId || undefined);

  const isNotFound =
    !query.isLoading &&
    !query.isFetching &&
    (query.isError || !query.data?.data);

  return {
    request: (query.data?.data as RequestData) ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isNotFound,
    refresh: query.refetch,
  };
}
