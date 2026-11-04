import React, { useMemo } from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import type { ReportItem } from "@/features/reports/types/report.types";
import { getReportsTableColumns } from "../ReportsTableColumns";
import EmptyReportFallback from "../EmptyReportsFallback";
import type { ReportsTableProps } from "./types";
import styles from "./ReportsTable.module.scss";

// Mesmo contrato do ReportsGrid, em linhas. A página é a fonte da verdade da
// paginação (1-based, `GET /reports?page=`) — aqui só traduz pro modelo 0-based
// do DataGrid. `reports` já é só a página atual.
const ReportsTable: React.FC<ReportsTableProps> = ({
  reports,
  total,
  pageSize,
  isLoading = false,
  currentPage = 1,
  onPageChange,
  onOpenReport,
  getMenuOptions,
  isMobile = false,
}) => {
  const columns = useMemo(() => getReportsTableColumns({ getMenuOptions, compact: isMobile }), [getMenuOptions, isMobile]);
  const paginationModel = useMemo<GridPaginationModel>(
    () => ({ page: currentPage - 1, pageSize }),
    [currentPage, pageSize],
  );

  return (
    <MuiBaseTable<ReportItem>
      columns={columns}
      rows={reports}
      total={total}
      paginationMode="server"
      paginationModel={paginationModel}
      onPaginationModelChange={(model) => onPageChange?.(model.page + 1)}
      pageSizeOptions={[pageSize]}
      loading={isLoading}
      onRowClick={onOpenReport}
      className={styles.tableWrap}
      minHeight={420}
      height={620}
      loadingScheme="primary"
      styleOverrides={{ rowHoverBackground: "#fafafa" }}
      emptyFallback={<EmptyReportFallback />}
    />
  );
};

export default ReportsTable;
