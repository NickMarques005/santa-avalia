import React from "react";
import styles from "./BinUsersTable.module.scss";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import { BinUsersTableProps } from "./types";
import { AppUser } from "@/features/user/types/user.types";
import NoBinUsersFoundFallback from "../NoBinUsersFoundFallback";
import { GridPaginationModel } from "@mui/x-data-grid";

export interface BinUsersTableExtendedProps extends BinUsersTableProps {
  paginationModel:         GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

const BinUsersTable: React.FC<BinUsersTableExtendedProps> = ({
  columns,
  columnVisibilityModel,
  users,
  totalItems,
  isLoading = false,
  onRowClick,
  height = "100%",
  maxHeight,
  isFilterActive = false,
  deletingId,
  restoringId,
  deletingIds,
  restoringIds,
  isTabletDown = false,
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
      maxHeight={maxHeight}
      className={styles.tableWrapper}
      emptyFallback={
        <NoBinUsersFoundFallback isFilterActive={isFilterActive} />
      }
      getRowClassName={(params) => {
        const classes: string[] = [];
        const id = params.row.id;
        // Aplica loading na row para qualquer operação em andamento
        if (
          id === deletingId  || deletingIds?.has(id)  ||
          id === restoringId || restoringIds?.has(id)
        ) {
          classes.push(styles.rowLoading);
        }
        if (isTabletDown) classes.push(styles.mobileRow);
        return classes.join(" ");
      }}
      loadingScheme={"admin"}
    />
  );
};

export default BinUsersTable;