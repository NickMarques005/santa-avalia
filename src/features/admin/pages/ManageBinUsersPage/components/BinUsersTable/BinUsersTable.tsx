import React from "react";
import styles from "./BinUsersTable.module.scss";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import { BinUsersTableProps } from "./types";
import { AppUser } from "@/shared/types/user/user.types";
import NoBinUsersFoundFallback from "../NoBinUsersFoundFallback";

const BinUsersTable: React.FC<BinUsersTableProps> = ({
  columns,
  columnVisibilityModel,
  users,
  isLoading = false,
  onRowClick,
  height = "100%",
  maxHeight,
  isFilterActive = false,
  deletingId,
  restoringId,
  isTabletDown = false,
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
      maxHeight={maxHeight}
      className={styles.tableWrapper}
      emptyFallback={
        <NoBinUsersFoundFallback isFilterActive={isFilterActive} />
      }
      getRowClassName={(params) => {
        const classes: string[] = [];
        if (params.row.id === deletingId || params.row.id === restoringId) {
          classes.push(styles.rowLoading);
        }
        if (isTabletDown) classes.push(styles.mobileRow);
        return classes.join(" ");
      }}
    />
  );
};

export default BinUsersTable;
