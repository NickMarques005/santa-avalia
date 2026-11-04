import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  REPORT_TEMPLATES_KEY,
  useArchiveReportTemplate,
  useBulkArchiveReportTemplates,
  useBulkDeleteReportTemplates,
  useCreateReportTemplate,
  useDeleteReportTemplate,
  useDuplicateReportTemplate,
  useGetReportTemplateById,
  useListReportTemplates,
  useSetReportTemplateVisibility,
  useUnarchiveReportTemplate,
  useUpdateReportTemplate,
} from "@/features/templates/services/report/reportTemplateApi";
import { unwrapResponse } from "@/features/templates/helpers/unwrapResponse.helper";
import type { CreateReportTemplateDto, UpdateReportTemplateDto } from "@/features/templates/types/template-report.types";

/**
 * Service hook centralizado para ReportTemplate — mesma forma de useTemplateFormService
 * (hooks reativos + mutations como promises + bulk), sem o `incrementUsage`: o uso é
 * contado no servidor quando o relatório é gerado com `templateId`.
 */
export const useTemplateReportService = () => {
  const queryClient = useQueryClient();

  const createMutation = useCreateReportTemplate();
  const updateMutation = useUpdateReportTemplate();
  const archiveMutation = useArchiveReportTemplate();
  const unarchiveMutation = useUnarchiveReportTemplate();
  const deleteMutation = useDeleteReportTemplate();
  const duplicateMutation = useDuplicateReportTemplate();
  const bulkArchiveMutation = useBulkArchiveReportTemplates();
  const bulkDeleteMutation = useBulkDeleteReportTemplates();
  const setVisibilityMutation = useSetReportTemplateVisibility();

  const invalidateAll = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: [REPORT_TEMPLATES_KEY] });
  }, [queryClient]);

  const createTemplate = useCallback(
    (payload: CreateReportTemplateDto) => unwrapResponse(createMutation.mutateAsync(payload), "Falha ao criar o template."),
    [createMutation],
  );

  const updateTemplate = useCallback(
    (id: string, values: UpdateReportTemplateDto) =>
      unwrapResponse(updateMutation.mutateAsync({ id, values }), "Falha ao atualizar o template."),
    [updateMutation],
  );

  const archiveTemplate = useCallback(
    (id: string) => unwrapResponse(archiveMutation.mutateAsync({ id }), "Falha ao arquivar o template."),
    [archiveMutation],
  );

  const unarchiveTemplate = useCallback(
    (id: string) => unwrapResponse(unarchiveMutation.mutateAsync({ id }), "Falha ao desarquivar o template."),
    [unarchiveMutation],
  );

  const deleteTemplate = useCallback(
    async (id: string, hard = false) => {
      await deleteMutation.mutateAsync({ id, hard });
    },
    [deleteMutation],
  );

  const duplicateTemplate = useCallback(
    (id: string) => unwrapResponse(duplicateMutation.mutateAsync({ id }), "Falha ao duplicar o template."),
    [duplicateMutation],
  );

  const bulkArchiveTemplates = useCallback(
    (ids: string[]) => unwrapResponse(bulkArchiveMutation.mutateAsync({ ids }), "Falha ao arquivar os templates."),
    [bulkArchiveMutation],
  );

  const bulkDeleteTemplates = useCallback(
    (ids: string[], hard = false) =>
      unwrapResponse(bulkDeleteMutation.mutateAsync({ ids, hard }), "Falha ao remover os templates."),
    [bulkDeleteMutation],
  );

  const setVisibility = useCallback(
    (id: string, visibility: "shared" | "global") =>
      unwrapResponse(setVisibilityMutation.mutateAsync({ id, visibility }), "Falha ao atualizar a visibilidade do template."),
    [setVisibilityMutation],
  );

  return {
    useList: useListReportTemplates,
    useGetById: useGetReportTemplateById,
    invalidateAll,
    createTemplate,
    updateTemplate,
    archiveTemplate,
    unarchiveTemplate,
    deleteTemplate,
    duplicateTemplate,
    bulkArchiveTemplates,
    bulkDeleteTemplates,
    setVisibility,
    isMutating:
      createMutation.isPending ||
      updateMutation.isPending ||
      archiveMutation.isPending ||
      duplicateMutation.isPending ||
      deleteMutation.isPending,
  };
};

export default useTemplateReportService;
