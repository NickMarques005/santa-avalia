import { keepPreviousData, useQuery, UseMutationOptions, useQueryClient } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { MakeRequestOptions } from "@/resources/api/MakeRequest";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { TEMPLATE_REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { Response } from "@/shared/types/api/response.types";
import type { TemplateSortType } from "@/features/templates/constants/templateSortDropdown.options";
import type { TemplateOwnershipFilter } from "@/features/templates/types/template-ownership.types";
import type { BulkTemplateActionResult } from "@/features/templates/types/template-bulk-action.types";
import type {
  CreateReportTemplateDto,
  ReportTemplate,
  UpdateReportTemplateDto,
} from "@/features/templates/types/template-report.types";
import type { ReportContext, ReportFormatType, ReportType } from "@/features/reports/types/report.types";

// Todos os hooks de ReportTemplate num só módulo (os de form/discipline são um arquivo por hook, quase
// idênticos entre si): o que muda de um para outro é só endpoint/método, então vai por `requestConfig`.
// O backend responde envelopado (`{ data, message, type }`) — por isso `Response<...>` nas mutations.
export const REPORT_TEMPLATES_KEY = "template-reports";
const REPORT_TEMPLATE_KEY = "template-report";

export interface ReportTemplatesListMeta {
  counts: { all: number; mine: number };
}

export interface UseListReportTemplatesParams {
  page?: number;
  limit?: number;
  search?: string;
  sort?: TemplateSortType;
  ownership?: TemplateOwnershipFilter;
  // Só os modelos deste contexto (evento × apresentação).
  context?: ReportContext;
  reportType?: ReportType;
  format?: ReportFormatType;
  includeArchived?: boolean;
  enabled?: boolean;
}

export function useListReportTemplates({
  page = 1,
  limit = 20,
  search,
  sort,
  ownership,
  context,
  reportType,
  format,
  includeArchived,
  enabled = true,
}: UseListReportTemplatesParams = {}) {
  const params = { page, limit, search, sort, ownership, context, reportType, format, includeArchived };

  return useQuery<PaginatedResult<ReportTemplate, ReportTemplatesListMeta>, Error>({
    queryKey: [REPORT_TEMPLATES_KEY, "list", params],
    queryFn: () =>
      fetchPagination<ReportTemplate, ReportTemplatesListMeta>({
        endpoint: TEMPLATE_REPORT_ENDPOINTS.LIST,
        query: {
          ...params,
          search: search || undefined,
          ownership: ownership && ownership !== "all" ? ownership : undefined,
        },
      }),
    placeholderData: keepPreviousData,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export function useGetReportTemplateById(id?: string, enabled = true) {
  return useRequestQuery<ReportTemplate>(
    [REPORT_TEMPLATE_KEY, id],
    {
      endpoint: id ? TEMPLATE_REPORT_ENDPOINTS.GET_BY_ID(id) : TEMPLATE_REPORT_ENDPOINTS.LIST,
      method: "GET",
    } as MakeRequestOptions,
    {
      enabled: !!id && enabled,
      retry: 1,
      select: (raw) =>
        raw && typeof raw === "object" && "data" in raw
          ? (raw as unknown as { data: ReportTemplate }).data
          : (raw as ReportTemplate),
    },
  );
}

// Mutation com a invalidação padrão (lista + detalhe + "usados recentemente").
function useReportTemplateMutation<TData, TVars extends { id?: string } | { ids: string[] } | CreateReportTemplateDto>(
  requestConfig: (vars: TVars) => MakeRequestOptions,
  options?: UseMutationOptions<TData, Error, TVars>,
) {
  const queryClient = useQueryClient();
  return useRequestMutation<TData, TVars>({
    requestConfig,
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: [REPORT_TEMPLATES_KEY] });
      queryClient.invalidateQueries({ queryKey: ["templates", "recent"] });
      const id = (variables as { id?: string }).id;
      if (id) queryClient.invalidateQueries({ queryKey: [REPORT_TEMPLATE_KEY, id] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}

type TemplateOptions<TData, TVars> = UseMutationOptions<Response<TData>, Error, TVars>;

export const useCreateReportTemplate = (options?: TemplateOptions<ReportTemplate, CreateReportTemplateDto>) =>
  useReportTemplateMutation<Response<ReportTemplate>, CreateReportTemplateDto>(
    (body) => ({ endpoint: TEMPLATE_REPORT_ENDPOINTS.CREATE, method: "POST", data: body }),
    options,
  );

export const useUpdateReportTemplate = (
  options?: TemplateOptions<ReportTemplate, { id: string; values: UpdateReportTemplateDto }>,
) =>
  useReportTemplateMutation<Response<ReportTemplate>, { id: string; values: UpdateReportTemplateDto }>(
    ({ id, values }) => ({ endpoint: TEMPLATE_REPORT_ENDPOINTS.UPDATE(id), method: "PATCH", data: values }),
    options,
  );

export const useSetReportTemplateVisibility = (
  options?: TemplateOptions<ReportTemplate, { id: string; visibility: "shared" | "global" }>,
) =>
  useReportTemplateMutation<Response<ReportTemplate>, { id: string; visibility: "shared" | "global" }>(
    ({ id, visibility }) => ({ endpoint: TEMPLATE_REPORT_ENDPOINTS.SET_VISIBILITY(id), method: "PATCH", data: { visibility } }),
    options,
  );

export const useArchiveReportTemplate = (options?: TemplateOptions<ReportTemplate, { id: string }>) =>
  useReportTemplateMutation<Response<ReportTemplate>, { id: string }>(
    ({ id }) => ({ endpoint: TEMPLATE_REPORT_ENDPOINTS.ARCHIVE(id), method: "POST" }),
    options,
  );

export const useUnarchiveReportTemplate = (options?: TemplateOptions<ReportTemplate, { id: string }>) =>
  useReportTemplateMutation<Response<ReportTemplate>, { id: string }>(
    ({ id }) => ({ endpoint: TEMPLATE_REPORT_ENDPOINTS.UNARCHIVE(id), method: "POST" }),
    options,
  );

export const useDuplicateReportTemplate = (options?: TemplateOptions<ReportTemplate, { id: string }>) =>
  useReportTemplateMutation<Response<ReportTemplate>, { id: string }>(
    ({ id }) => ({ endpoint: TEMPLATE_REPORT_ENDPOINTS.DUPLICATE(id), method: "POST" }),
    options,
  );

export const useDeleteReportTemplate = (options?: TemplateOptions<void, { id: string; hard?: boolean }>) =>
  useReportTemplateMutation<Response<void>, { id: string; hard?: boolean }>(
    ({ id, hard }) => ({
      endpoint: hard ? `${TEMPLATE_REPORT_ENDPOINTS.DELETE(id)}?hard=true` : TEMPLATE_REPORT_ENDPOINTS.DELETE(id),
      method: "DELETE",
    }),
    options,
  );

export const useBulkArchiveReportTemplates = (options?: TemplateOptions<BulkTemplateActionResult, { ids: string[] }>) =>
  useReportTemplateMutation<Response<BulkTemplateActionResult>, { ids: string[] }>(
    ({ ids }) => ({ endpoint: TEMPLATE_REPORT_ENDPOINTS.BULK_ARCHIVE, method: "POST", data: { ids } }),
    options,
  );

export const useBulkDeleteReportTemplates = (
  options?: TemplateOptions<BulkTemplateActionResult, { ids: string[]; hard?: boolean }>,
) =>
  useReportTemplateMutation<Response<BulkTemplateActionResult>, { ids: string[]; hard?: boolean }>(
    ({ ids, hard }) => ({
      endpoint: hard ? `${TEMPLATE_REPORT_ENDPOINTS.BULK_DELETE}?hard=true` : TEMPLATE_REPORT_ENDPOINTS.BULK_DELETE,
      method: "DELETE",
      data: { ids },
    }),
    options,
  );
