import { useInfiniteQuery } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import {
  FormOverviewItem,
  MyFormScope,
  MyFormsMeta,
} from "@/features/form/types/form.item.types";
import { fetchMyFormsPage } from "./helpers/fetchMyFormsPage.helper.api";

const DEFAULT_LIMIT = 12;

interface UseGetMyFormsArgs {
  scope?: MyFormScope;
  limit?: number;
  enabled?: boolean;
  sort?: string;
  search?: string;
  status?: string;
  visibility?: string;
  editedByMe?: boolean;
  /** Só forms que o usuário editou com outras pessoas editando agora. */
  editingNow?: boolean;
  /** Com status "draft": inclui os publicados com revisão aberta. */
  withOpenRevision?: boolean;
  /** Tira um form do resultado (o que está aberto no builder). */
  excludeFormId?: string | null;
}

export function useGetMyForms({
  scope,
  sort,
  search,
  status,
  visibility,
  editedByMe,
  editingNow,
  withOpenRevision,
  excludeFormId,
  limit = DEFAULT_LIMIT,
  enabled = true,
}: UseGetMyFormsArgs) {
  const key = [
    "forms",
    "my",
    scope ?? "all",
    limit,
    sort ?? null,
    search ?? null,
    status ?? null,
    visibility ?? null,
    editedByMe ?? null,
    editingNow ?? null,
    withOpenRevision ?? null,
    excludeFormId ?? null,
  ] as const;

  return useInfiniteQuery<PaginatedResult<FormOverviewItem, MyFormsMeta>, Error>({
    queryKey: key,
    queryFn: ({
      pageParam,
    }): Promise<PaginatedResult<FormOverviewItem, MyFormsMeta>> => {
      const page =
        typeof pageParam === "number" ? pageParam : Number(pageParam) || 1;

      return fetchMyFormsPage({
        pageParam: page,
        limit,
        extraQuery: {
          scope,
          sort: sort ?? undefined,
          search: search || undefined,
          status: status ?? undefined,
          visibility: visibility ?? undefined,
          editedByMe,
          editingNow: editingNow || undefined,
          withOpenRevision: withOpenRevision || undefined,
          excludeFormId: excludeFormId || undefined,
        },
      });
    },
    getNextPageParam: (last) => last.nextPage,
    initialPageParam: 1,
    enabled,
    // "Sendo editados agora" muda a todo instante — sem cache.
    staleTime: editingNow ? 0 : 1000 * 60 * 2,
    retry: 2,
  });
}
