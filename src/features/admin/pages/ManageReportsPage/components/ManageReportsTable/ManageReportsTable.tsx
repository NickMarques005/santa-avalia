import React from "react";
import { GridColDef, GridColumnVisibilityModel, GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import type { AdminReportItem } from "@/features/admin/types/adminReport.types";
import NoReportsFoundFallback from "../NoReportsFoundFallback";
import styles from "./ManageReportsTable.module.scss";

interface ManageReportsTableProps {
  columns: GridColDef<AdminReportItem>[];
  reports: AdminReportItem[];
  totalItems: number;
  isLoading?: boolean;
  selectedIds?: Set<string>;
  onRowClick?: (report: AdminReportItem) => void;
  columnVisibilityModel?: GridColumnVisibilityModel;
  isFilterActive?: boolean;
  onClearFilters?: () => void;
  pageSize: number;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

const ManageReportsTable: React.FC<ManageReportsTableProps> = ({
  columns,
  reports,
  totalItems,
  isLoading = false,
  selectedIds,
  onRowClick,
  columnVisibilityModel,
  isFilterActive = false,
  onClearFilters,
  pageSize,
  paginationModel,
  onPaginationModelChange,
}) => (
  <MuiBaseTable<AdminReportItem>
    columns={columns}
    columnVisibilityModel={columnVisibilityModel}
    rows={reports}
    total={totalItems}
    paginationMode="server"
    paginationModel={paginationModel}
    onPaginationModelChange={onPaginationModelChange}
    // Tamanho de página único (o mesmo da grade): sem seletor de linhas por página.
    pageSizeOptions={[pageSize]}
    onRowClick={onRowClick}
    getRowClassName={({ row }) => (selectedIds?.has(row.id) ? "row-selected" : "")}
    loading={isLoading}
    height="100%"
    className={styles.tableWrapper}
    loadingScheme="admin"
    styleOverrides={{ rowHoverBackground: "#eff6ff" }}
    emptyFallback={<NoReportsFoundFallback isFilterActive={isFilterActive} onClearFilters={onClearFilters} />}
  />
);

export default ManageReportsTable;
