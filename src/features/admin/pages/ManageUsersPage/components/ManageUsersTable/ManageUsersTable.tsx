import React from "react";
import styles from "./ManageUsersTable.module.scss";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import { ManageUsersTableProps } from "./types";
import { AppUser } from "@/shared/types/user/user.types";
import NoAppUsersFoundFallback from "../NoAppUsersFoundFallback/NoAppUsersFoundFallback";

const ManageUsersTable: React.FC<ManageUsersTableProps> = ({
  columns,
  users,
  isLoading = false,
  onRowClick,
  height = "100%",
  isFilterActive = false,
  columnVisibilityModel,
  deletingId,
  isTabletDown,
}) => {
  return (
    <MuiBaseTable<AppUser>
      columns={columns}
      columnVisibilityModel={columnVisibilityModel}
      rows={users}
      total={users.length}
      initialPageSize={10}
      pageSizeOptions={[10, 25, 50]}
      onRowClick={onRowClick}
      loading={isLoading}
      height={height}
      className={styles.tabletWrapper}
      emptyFallback={
        <NoAppUsersFoundFallback isFilterActive={isFilterActive} />
      }
      getRowClassName={(params) => {
        const classes = [];
        if (params.row.id === deletingId) classes.push(styles.rowLoading);
        if (isTabletDown) classes.push(styles.mobileRow);
        return classes.join(" ");
      }}
    />
  );
};

export default ManageUsersTable;
