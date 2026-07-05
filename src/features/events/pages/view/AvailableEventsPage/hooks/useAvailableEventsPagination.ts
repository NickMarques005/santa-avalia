import { usePagination } from "@/shared/hooks/pagination/usePagination";

export const PAGE_SIZE = 20;

export function useAvailableEventsPagination() {
  return usePagination({ pageSize: PAGE_SIZE });
}
