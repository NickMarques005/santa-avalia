import React, { useEffect, useMemo } from "react";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import { useSelection } from "@/shared/hooks/ui/selection/useSelection";
import { useExport } from "@/shared/lib/export";
import { useGetLogSummary, useListAdminLogs } from "@/features/admin/services/operations/adminLogs.api";
import { formatDateTime } from "@/features/admin/helpers/formatOps";
import type { AdminLogItem } from "@/features/admin/types/adminOperations.types";
import LogsActivityChart from "./components/LogsActivityChart/LogsActivityChart";
import LogsControls from "./components/LogsControls/LogsControls";
import LogsTable from "./components/LogsTable/LogsTable";
import { LOG_CATEGORY_LABEL, LOG_LEVEL_CONFIG } from "./constants/adminLogs.options";
import { AUTO_REFRESH_MS, PAGE_SIZE, useAdminLogFilters } from "./hooks/useAdminLogFilters";

const EXPORT_COLUMNS = [
  { key: "when", label: "Quando", width: 20 },
  { key: "level", label: "Nível", width: 10 },
  { key: "category", label: "Categoria", width: 16 },
  { key: "action", label: "Ação", width: 18 },
  { key: "message", label: "Mensagem", width: 60 },
  { key: "actor", label: "Quem", width: 28 },
  { key: "method", label: "Método", width: 10 },
  { key: "path", label: "Caminho", width: 32 },
  { key: "status", label: "Status", width: 8 },
];

const toExportRow = (log: AdminLogItem) => ({
  when: formatDateTime(log.createdAt),
  level: LOG_LEVEL_CONFIG[log.level].label,
  category: LOG_CATEGORY_LABEL[log.category],
  action: log.action,
  message: log.message,
  actor: log.actor?.email ?? "Sistema",
  method: log.request?.method ?? "",
  path: log.request?.path ?? "",
  status: log.request?.status ?? "",
});

// Logs dos últimos 7 dias: gráfico por dia + lista filtrável (nível, categoria, busca) e paginada.
// Sistema → Logs: atividade dos últimos 7 dias, filtros e exportação.
const AdminSystemLogsPage: React.FC = () => {
  const filters = useAdminLogFilters();
  const { queryParams, page, setPage, autoRefresh } = filters;

  const { data: logs, isLoading, isFetching, dataUpdatedAt } = useListAdminLogs({ ...queryParams, page, limit: PAGE_SIZE }, { refetchInterval: autoRefresh ? AUTO_REFRESH_MS : false });
  const { data: summaryResponse } = useGetLogSummary();
  const summary = summaryResponse?.data;

  const rows = useMemo(() => logs?.data ?? [], [logs?.data]);
  const total = logs?.total ?? 0;

  // Seleção vale só para a página e o filtro atuais (a exportação usa as linhas carregadas).
  const selection = useSelection<string>();
  const queryKey = JSON.stringify([queryParams, page]);
  useEffect(() => {
    selection.deselectAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryKey]);

  const isPageFullySelected = rows.length > 0 && rows.every((log) => selection.isSelected(log.id));
  const togglePageSelection = () => {
    if (isPageFullySelected) rows.forEach((log) => selection.deselect(log.id));
    else selection.selectAll(rows.map((log) => log.id));
  };

  const { exportData, isExporting } = useExport();
  const downloadSelected = () => {
    const selected = rows.filter((log) => selection.isSelected(log.id));
    void exportData({
      format: "csv",
      payload: {
        filename: `logs-${new Date().toISOString().slice(0, 10)}.csv`,
        sheet: { name: "Logs", columns: EXPORT_COLUMNS, rows: selected.map(toExportRow) },
        delimiter: ";",
        encoding: "utf-8-bom",
      },
    });
  };

  return (
    <>
      {summary && <LogsActivityChart summary={summary} />}

      <DashboardCardSection>
        <LogsControls
          filters={filters}
          totalCount={total}
          selectionCount={selection.count}
          isPageFullySelected={isPageFullySelected}
          onTogglePageSelection={togglePageSelection}
          onClearSelection={selection.deselectAll}
          onDownloadSelected={downloadSelected}
          isDownloading={isExporting}
          lastUpdatedAt={dataUpdatedAt}
          isRefreshing={isFetching}
        />

        <LogsTable
          logs={rows}
          total={total}
          isLoading={isLoading}
          hasFilters={filters.hasFilters}
          selectedIds={selection.selectedIds}
          onToggleSelect={selection.toggle}
          isPageFullySelected={isPageFullySelected}
          onTogglePageSelection={togglePageSelection}
          pageSize={PAGE_SIZE}
          paginationModel={{ page: page - 1, pageSize: PAGE_SIZE }}
          onPaginationModelChange={(model) => setPage(model.page + 1)}
        />
      </DashboardCardSection>
    </>
  );
};

export default AdminSystemLogsPage;
