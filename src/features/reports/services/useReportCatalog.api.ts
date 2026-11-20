import { useMemo } from "react";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { REPORT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { ReportCatalog, ReportContext, ReportType, ReportTypeDefinition } from "@/features/reports/types/report.types";
import type { Response } from "@/shared/types/api/response.types";

// Catálogo fixo do back (tipos e peças por contexto). Não muda em tempo de execução: uma busca por sessão.
export function useReportCatalog() {
  const query = useRequestQuery<Response<ReportCatalog>>(
    ["reports", "catalog"],
    { endpoint: REPORT_ENDPOINTS.CATALOG, method: "GET" },
    { staleTime: Infinity, gcTime: Infinity },
  );
  return { catalog: query.data?.data ?? null, isLoading: query.isLoading, isError: query.isError };
}

// Definição de um tipo num contexto (`undefined` enquanto carrega ou se o contexto não oferece o tipo).
export function useReportTypeDefinition(context: ReportContext, type: ReportType | undefined): ReportTypeDefinition | undefined {
  const { catalog } = useReportCatalog();
  return useMemo(() => catalog?.[context].find((definition) => definition.type === type), [catalog, context, type]);
}

// Tipos que o contexto oferece, na ordem do catálogo.
export function useReportContextTypes(context: ReportContext): ReportType[] {
  const { catalog } = useReportCatalog();
  return useMemo(() => (catalog?.[context] ?? []).map((definition) => definition.type), [catalog, context]);
}

export default useReportCatalog;
