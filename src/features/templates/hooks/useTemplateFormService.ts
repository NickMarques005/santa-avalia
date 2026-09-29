import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";

import {
  useArchiveFormTemplate,
  useBulkArchiveFormTemplates,
  useBulkDeleteFormTemplates,
  useCreateFormTemplate,
  useDeleteFormTemplate,
  useDuplicateFormTemplate,
  useGetFormTemplateById,
  useIncrementFormTemplateUsage,
  useListTemplateForms,
  useSetFormTemplateVisibility,
  useUnarchiveFormTemplate,
  useUpdateFormTemplate,
} from "@/features/templates/services/form";

import {
  CreateFormTemplateDto,
  FormTemplate,
  UpdateFormTemplateDto,
} from "@/features/templates/types/template-form.types";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { Response } from "@/shared/types/api/response.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

// As mutations de FormTemplate respondem envelopadas (`{ success, data,
// message }`, ver handleSuccess no backend) — desembrulha aqui pra que os
// métodos deste service continuem devolvendo a entidade pura pra quem já
// consome `useTemplateFormService()` (mesmo contrato de antes).
async function unwrap<T>(promise: Promise<Response<T>>, fallbackError: string): Promise<T> {
  const res = await promise;
  if (res.data === undefined) throw new Error(res.error || res.message || fallbackError);
  return res.data;
}

/**
 * Service hook centralizado para FormTemplate — espelha
 * useTemplateDisciplineService, incluindo bulk archive/delete.
 */
export const useTemplateFormService = () => {
  const queryClient = useQueryClient();

  // hooks reativos (use no componente)
  const useList = useListTemplateForms;
  const useGetById = useGetFormTemplateById;

  // mutations (instâncias)
  const createMutation = useCreateFormTemplate();
  const updateMutation = useUpdateFormTemplate();
  const archiveMutation = useArchiveFormTemplate();
  const unarchiveMutation = useUnarchiveFormTemplate();
  const incrementMutation = useIncrementFormTemplateUsage();
  const deleteMutation = useDeleteFormTemplate();
  const duplicateMutation = useDuplicateFormTemplate();
  const bulkArchiveMutation = useBulkArchiveFormTemplates();
  const bulkDeleteMutation = useBulkDeleteFormTemplates();
  const setVisibilityMutation = useSetFormTemplateVisibility();

  const prefetchTemplates = useCallback(
    async (params?: { search?: string; limit?: number; page?: number }) => {
      const { search = "", limit = 20, page = 1 } = params || {};

      const key = [
        "template-forms",
        "list",
        { page, limit, search: search ?? null, ownership: null, includeArchived: null, includeDeleted: null },
      ] as const;

      return queryClient.prefetchQuery({
        queryKey: key,
        queryFn: () =>
          fetchPagination<FormTemplate>({
            endpoint: TEMPLATE_FORM_ENDPOINTS.LIST,
            query: { page, limit, search: search || undefined },
          }) as Promise<PaginatedResult<FormTemplate>>,
      });
    },
    [queryClient],
  );

  const invalidateAll = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["template-forms"] });
  }, [queryClient]);

  const createTemplate = useCallback(
    (payload: CreateFormTemplateDto) =>
      unwrap(createMutation.mutateAsync(payload), "Falha ao criar o template."),
    [createMutation],
  );

  const updateTemplate = useCallback(
    (id: string, values: UpdateFormTemplateDto) =>
      unwrap(updateMutation.mutateAsync({ id, values }), "Falha ao atualizar o template."),
    [updateMutation],
  );

  const archiveTemplate = useCallback(
    (id: string) => unwrap(archiveMutation.mutateAsync({ id }), "Falha ao arquivar o template."),
    [archiveMutation],
  );

  const unarchiveTemplate = useCallback(
    (id: string) => unwrap(unarchiveMutation.mutateAsync({ id }), "Falha ao desarquivar o template."),
    [unarchiveMutation],
  );

  const incrementUsage = useCallback(
    (id: string) => unwrap(incrementMutation.mutateAsync({ id }), "Falha ao incrementar o uso do template."),
    [incrementMutation],
  );

  const deleteTemplate = useCallback(
    async (id: string, hard = false) => {
      await deleteMutation.mutateAsync({ id, hard });
    },
    [deleteMutation],
  );

  const duplicateTemplate = useCallback(
    (id: string) => unwrap(duplicateMutation.mutateAsync({ id }), "Falha ao duplicar o template."),
    [duplicateMutation],
  );

  const bulkArchiveTemplates = useCallback(
    (ids: string[]) => unwrap(bulkArchiveMutation.mutateAsync({ ids }), "Falha ao arquivar os templates."),
    [bulkArchiveMutation],
  );

  const bulkDeleteTemplates = useCallback(
    (ids: string[], hard = false) =>
      unwrap(bulkDeleteMutation.mutateAsync({ ids, hard }), "Falha ao remover os templates."),
    [bulkDeleteMutation],
  );

  const setVisibility = useCallback(
    (id: string, visibility: "shared" | "global") =>
      unwrap(setVisibilityMutation.mutateAsync({ id, visibility }), "Falha ao atualizar a visibilidade do template."),
    [setVisibilityMutation],
  );

  return {
    // hooks reativos (use no componente)
    useList,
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
    duplicateTemplate,
    bulkArchiveTemplates,
    bulkDeleteTemplates,
    setVisibility,

    // exposição das mutation instances caso o consumidor queira status/loading
    _mutations: {
      createMutation,
      updateMutation,
      archiveMutation,
      unarchiveMutation,
      incrementMutation,
      deleteMutation,
      duplicateMutation,
      bulkArchiveMutation,
      bulkDeleteMutation,
      setVisibilityMutation,
    },
  };
};

export default useTemplateFormService;
