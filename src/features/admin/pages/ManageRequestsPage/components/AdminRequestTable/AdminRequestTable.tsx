import React from "react";
import styles from "./AdminRequestTable.module.scss";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import {
  RequestData,
  RequestStatusFilterType,
} from "@/shared/types/request/request.types";
import {
  GridColumnVisibilityModel,
  GridPaginationModel,
} from "@mui/x-data-grid";
import NoUserInvitationFoundFallback from "@/features/admin/pages/ManageRequestsPage/components/NoUserInvitationFoundFallback";
import { getAdminRequestColumns } from "../AdminRequestTableColumns/AdminRequestTableColumns";
import AdminRequestTableToolbar from "../AdminRequestTableToolbar/AdminRequestTableToolbar";
import { useNavigate } from "react-router-dom";
import { buildRequestDetailPath } from "@/shared/constants/paths/app/admin/adminPaths";

interface AdminRequestTableProps {
  requests: RequestData[];
  totalItems?: number;
  isLoading?: boolean;
  isFilterActive?: boolean;
  statusFilter?: RequestStatusFilterType;
  isMobileLargeDown?: boolean;
  isTabletDown?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onDelete: (id: string) => void;
  deletingId?: string | null;
  columnVisibilityModel?: GridColumnVisibilityModel;
  onRefresh?: () => void;
  toolbarLeftActions?: React.ReactNode;
  // Seleção
  selectionMode?: boolean;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  hasSelection?: boolean;
  onClearSelection?: () => void;
  onEnterSelectionMode?: () => void;
  onExitSelectionMode?: () => void;
  selectionCount?: number;
  // Batch actions
  onBatchApprove?: () => void;
  onBatchDelete?: () => void;
  isApprovingMany?: boolean;
  isDeletingMany?: boolean;
}

const AdminRequestTable: React.FC<AdminRequestTableProps> = ({
  requests,
  totalItems = 0,
  isLoading = false,
  isFilterActive = false,
  statusFilter = "pending",
  isMobileLargeDown = false,
  isTabletDown = false,
  paginationModel,
  onPaginationModelChange,
  onApprove,
  onReject,
  onDelete,
  deletingId,
  columnVisibilityModel,
  onRefresh,
  toolbarLeftActions,
  selectionMode = false,
  selectedIds,
  onToggleSelect,
  onTogglePageSelection,
  isPageFullySelected,
  hasSelection,
  onClearSelection,
  onEnterSelectionMode,
  onExitSelectionMode,
  selectionCount = 0,
  onBatchApprove,
  onBatchDelete,
  isApprovingMany = false,
  isDeletingMany = false,
}) => {
  const navigate = useNavigate();

  const columns = getAdminRequestColumns({
    statusFilter,
    isTabletDown,
    isMobileLargeDown,
    onApprove,
    onReject,
    onDelete,
    deletingId,
    selectionMode,
    selectedIds,
    onToggleSelect,
    onTogglePageSelection,
    isPageFullySelected,
    hasSelection,
    onClearSelection,
    onExitSelectionMode,
  });

  return (
    <div className={styles.tableWrapper}>
      <AdminRequestTableToolbar
        paginationModel={paginationModel}
        totalItems={totalItems}
        onPaginationModelChange={onPaginationModelChange}
        isLoading={isLoading}
        onRefresh={onRefresh}
        leftActions={toolbarLeftActions}
        selectionMode={selectionMode}
        selectionCount={selectionCount}
        onEnterSelectionMode={onEnterSelectionMode}
        onExitSelectionMode={onExitSelectionMode}
        onBatchApprove={onBatchApprove}
        onBatchDelete={onBatchDelete}
        isApprovingMany={isApprovingMany}
        isDeletingMany={isDeletingMany}
        showBatchApprove={statusFilter === "pending"}
      />

      <MuiBaseTable<RequestData>
        columns={columns}
        columnVisibilityModel={columnVisibilityModel}
        rows={requests}
        total={totalItems}
        rowHeight={44}
        paginationMode="server"
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationModelChange}
        pageSizeOptions={[10, 25, 50]}
        loading={isLoading}
        height="auto"
        minHeight={undefined}
        topPagination={false}
        {...({ hideFooter: true } as object)}
        emptyFallback={
          <NoUserInvitationFoundFallback isFilterActive={isFilterActive} />
        }
        onRowClick={(row) => {
          if (selectionMode) {
            onToggleSelect?.(row.id);
          } else {
            navigate(buildRequestDetailPath(row.id));
          }
        }}
        getRowClassName={(params) => {
          const priority = params.row.priority as string;
          const classes: string[] = [];
          if (!selectionMode) classes.push(styles.clickableRow);
          if (selectionMode) classes.push(styles.selectableRow);
          if (params.row.id === deletingId) classes.push(styles.rowDeleting);
          if (priority) classes.push(styles[`priority_${priority}`] ?? "");
          if (isTabletDown) classes.push(styles.mobileRow);
          return classes.join(" ").trim();
        }}
        loadingScheme="admin"
      />
    </div>
  );
};

export default AdminRequestTable;
