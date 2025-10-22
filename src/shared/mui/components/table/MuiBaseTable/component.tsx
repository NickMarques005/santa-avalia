// src/shared/mui/components/table/MuiBaseTable.tsx
import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import {
  DataGrid,
  GridSortModel,
  GridRowParams,
} from "@mui/x-data-grid";
import { MuiBaseTableProps, TypedSortModel } from "./types";

/**
 * MuiBaseTable
 * - genérico T constrained (tem opcionalmente id)
 * - suporta modo server-side via fetchRows(params)
 * - aceita `query?: string` (search) para ser controlada externamente
 */

const MuiBaseTable = <T extends { id?: string }>({
  columns,
  fetchRows,
  rows: rowsProp,
  total: totalProp,
  pageSizeOptions = [10, 25, 50],
  initialPageSize = 10,
  rowIdGetter,
  height = 560,
  loading: loadingProp,
  checkboxSelection = false,
  onRowClick,
  className,
  query,
}: MuiBaseTableProps<T>) => {
  const [page, setPage] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(initialPageSize);
  const [sortModel, setSortModel] = useState<TypedSortModel<T>>([]);

  const [rows, setRows] = useState<T[]>(rowsProp ?? []);
  const [total, setTotal] = useState<number>(totalProp ?? (rowsProp?.length ?? 0));
  const [loading, setLoading] = useState<boolean>(!!loadingProp);

  useEffect(() => {
    if (!fetchRows && rowsProp) {
      setRows(rowsProp);
      setTotal(totalProp ?? rowsProp.length);
      setLoading(false);
    }
  }, [rowsProp, totalProp, fetchRows]);

  useEffect(() => {
    if (!fetchRows) return;
    let mounted = true;
    setLoading(true);

    fetchRows({ page, pageSize, sortModel, query })
      .then((res) => {
        if (!mounted) return;
        setRows(res.rows);
        setTotal(res.total);
      })
      .catch(() => {
        if (!mounted) return;
        setRows([]);
        setTotal(0);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [fetchRows, page, pageSize, sortModel, query]);

  useEffect(() => {
    if (typeof loadingProp !== "undefined") setLoading(loadingProp);
  }, [loadingProp]);

  const getRowId = (r: T) => {
    if (rowIdGetter) return rowIdGetter(r);
    return r.id ?? JSON.stringify(r);
  };

  return (
    <Box className={className} sx={{ width: "100%" }}>
      <DataGrid<T>
        rows={rows}
        rowCount={total}
        columns={columns}
        pagination
        paginationMode={fetchRows ? "server" : "client"}
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={(model) => {
          setPage(model.page);
          setPageSize(model.pageSize);
        }}
        pageSizeOptions={pageSizeOptions}
        sortingMode={fetchRows ? "server" : "client"}
        sortModel={sortModel as GridSortModel}
        onSortModelChange={(sm) => setSortModel(sm as TypedSortModel<T>)}
        loading={loading}
        checkboxSelection={checkboxSelection}
        getRowId={getRowId}
        onRowClick={(params: GridRowParams<T>) => onRowClick && onRowClick(params.row)}
        density="comfortable"
        sx={{
          border: "none",
          ".MuiDataGrid-columnHeader": { background: "#fbfbfb" },
        }}
        disableRowSelectionOnClick
        style={{ height: typeof height === "number" ? height : undefined }}
      />
    </Box>
  );
};

export default MuiBaseTable;