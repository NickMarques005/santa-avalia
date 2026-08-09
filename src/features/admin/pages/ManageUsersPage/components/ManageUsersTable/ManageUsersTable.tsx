import React from "react";
import styles from "./ManageUsersTable.module.scss";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import { ManageUsersTableProps } from "./types";
import { AppUser } from "@/features/user/types/user.types";
import NoAppUsersFoundFallback from "../NoAppUsersFoundFallback/NoAppUsersFoundFallback";
import { GridPaginationModel } from "@mui/x-data-grid";

export interface ManageUsersTableExtendedProps extends ManageUsersTableProps {
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

const ManageUsersTable: React.FC<ManageUsersTableExtendedProps> = ({
  columns,
  users,
  totalItems,
  isLoading = false,
  onRowClick,
  height = "100%",
  isFilterActive = false,
  columnVisibilityModel,
  deletingId,
  deletingIds,
  isTabletDown,
  paginationModel,
  onPaginationModelChange,
}) => {
  return (
    <MuiBaseTable<AppUser>
      columns={columns}
      columnVisibilityModel={columnVisibilityModel}
      rows={users}
      total={totalItems}
      paginationMode="server"
      paginationModel={paginationModel}
      onPaginationModelChange={onPaginationModelChange}
      pageSizeOptions={[10, 25, 50]}
      onRowClick={onRowClick}
      loading={isLoading}
      height={height}
      className={styles.tabletWrapper}
      loadingScheme="admin"
      styleOverrides={{
        rowHoverBackground: "#eff6ff",
      }}
      emptyFallback={
        <NoAppUsersFoundFallback isFilterActive={isFilterActive} />
      }
      getRowClassName={(params) => {
        const classes: string[] = [];
        if (params.row.id === deletingId || deletingIds?.has(params.row.id)) {
          classes.push(styles.rowLoading);
        }
        if (isTabletDown) classes.push(styles.mobileRow);
        return classes.join(" ");
      }}
    />
  );
};

export default ManageUsersTable;
