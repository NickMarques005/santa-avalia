import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";

import {
  useArchiveTemplateDiscipline,
  useBulkArchiveTemplateDisciplines,
  useBulkDeleteTemplateDisciplines,
  useCreateTemplateDiscipline,
  useDeleteTemplateDiscipline,
  useDuplicateTemplateDiscipline,
  useGetTemplateDisciplineById,
  useGetTemplateDisciplines,
  useIncrementTemplateUsage,
  useListTemplateDisciplines,
  useSetTemplateDisciplineVisibility,
  useUnarchiveTemplateDiscipline,
  useUpdateTemplateDiscipline,
} from "@/features/templates/services/discipline";

import {
  CreateTemplateDisciplineDto,
  UpdateTemplateDisciplineDto,
} from "@/features/templates/types/template-discipline.types";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

/**
 * Service hook centralizado para TemplateDiscipline.
 */
export const useTemplateDisciplineService = () => {
  const queryClient = useQueryClient();

  // hooks reativos (use no componente)
  const useList = useGetTemplateDisciplines;
  // listagem paginada server-side (sort/ownership reais) — usada pela tabela
  // de DisciplineTemplatesPage, ver useListTemplateDisciplines.api.ts
  const useListPaged = useListTemplateDisciplines;
  const useGetById = useGetTemplateDisciplineById;

  // mutations (instâncias)
  const createMutation = useCreateTemplateDiscipline();
  const updateMutation = useUpdateTemplateDiscipline();
  const archiveMutation = useArchiveTemplateDiscipline();
  const unarchiveMutation = useUnarchiveTemplateDiscipline();
  const incrementMutation = useIncrementTemplateUsage();
  const deleteMutation = useDeleteTemplateDiscipline();
  const bulkArchiveMutation = useBulkArchiveTemplateDisciplines();
  const bulkDeleteMutation = useBulkDeleteTemplateDisciplines();
  const setVisibilityMutation = useSetTemplateDisciplineVisibility();
  const duplicateMutation = useDuplicateTemplateDiscipline();

  const prefetchTemplates = useCallback(
  async (params?: {
    search?: string;
    limit?: number;
    templateType?: string;
    tags?: string[];
    includeArchived?: boolean;
    includeDeleted?: boolean;
    page?: number;
  }) => {
    const {
      search = "",
      limit = 20,
      templateType,
      tags,
      includeArchived = false,
      includeDeleted = false,
      page = 1,
    } = params || {};

    const key = [
      "template-disciplines",
      { search, limit, templateType, tags, includeArchived, includeDeleted },
    ] as const;

    // queryFn compatível com fetchInfiniteQuery / useInfiniteQuery
    const queryFn = async ({ pageParam = page }: { pageParam?: number } = {}) => {
      const result = await fetchPagination<TemplateDiscipline>({
        endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.LIST,
        query: {
          page: pageParam as number,
          limit,
          search,
          templateType,
          tags,
          includeArchived,
          includeDeleted,
        },
      });
      return result as PaginatedResult<TemplateDiscipline>;
    };

    // Agora passamos initialPageParam — requerido pela tipagem do react-query
    return queryClient.prefetchInfiniteQuery({
      queryKey: key as readonly unknown[],
      queryFn,
      initialPageParam: page,
    });
  },
  [queryClient]
);

  const invalidateAll = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["template-disciplines"] });
  }, [queryClient]);

  // wrappers das mutações (promessas)
  const createTemplate = useCallback(
    (payload: CreateTemplateDisciplineDto) =>
      createMutation.mutateAsync(payload),
    [createMutation]
  );

  const updateTemplate = useCallback(
    (id: string, values: UpdateTemplateDisciplineDto) =>
      updateMutation.mutateAsync({ id, values }),
    [updateMutation]
  );

  const archiveTemplate = useCallback(
    (id: string, reason?: string) =>
      archiveMutation.mutateAsync({ id, reason }),
    [archiveMutation]
  );

  const unarchiveTemplate = useCallback(
    (id: string) => unarchiveMutation.mutateAsync({ id }),
    [unarchiveMutation]
  );

  const incrementUsage = useCallback(
    (id: string) => incrementMutation.mutateAsync({ id }),
    [incrementMutation]
  );

  const deleteTemplate = useCallback(
    (id: string, hard = false) => deleteMutation.mutateAsync({ id, hard }),
    [deleteMutation]
  );

  const bulkArchiveTemplates = useCallback(
    (ids: string[]) => bulkArchiveMutation.mutateAsync({ ids }),
    [bulkArchiveMutation]
  );

  const bulkDeleteTemplates = useCallback(
    (ids: string[], hard = false) => bulkDeleteMutation.mutateAsync({ ids, hard }),
    [bulkDeleteMutation]
  );

  const setVisibility = useCallback(
    (id: string, visibility: "shared" | "global") =>
      setVisibilityMutation.mutateAsync({ id, visibility }),
    [setVisibilityMutation]
  );

  const duplicateTemplate = useCallback(
    (id: string) => duplicateMutation.mutateAsync({ id }),
    [duplicateMutation]
  );

  return {
    // hooks reativos (use no componente)
    useList,
    useListPaged,
    useGetById,

    // programático
    prefetchTemplates,
    invalidateAll,

    // mutations (promises)
    createTemplate,
    updateTemplate,
    archiveTemplate,
    unarchiveTemplate,
    incrementUsage,
    deleteTemplate,
    bulkArchiveTemplates,
    bulkDeleteTemplates,
    setVisibility,
    duplicateTemplate,

    // exposição das mutation instances caso o consumidor queira status/loading
    _mutations: {
      createMutation,
      updateMutation,
      archiveMutation,
      unarchiveMutation,
      incrementMutation,
      deleteMutation,
      bulkArchiveMutation,
      bulkDeleteMutation,
      setVisibilityMutation,
      duplicateMutation,
    },
  };
};

export default useTemplateDisciplineService;