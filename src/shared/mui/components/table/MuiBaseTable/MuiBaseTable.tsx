import { useEffect, useState, useMemo } from "react";
import { Box } from "@mui/material";
import { DataGrid, GridSortModel, GridRowParams } from "@mui/x-data-grid";
import { MuiBaseTableProps, TypedSortModel } from "./types";
import React from "react";
import { defaultMuiTablePtBrLocaleText } from "@/shared/constants/component/mui-table.map.locale-text";

const MuiBaseTable = <T extends { id?: string }>({
  columns,
  fetchRows,
  rows: rowsProp,
  total: totalProp,
  pageSizeOptions = [10, 25, 50],
  initialPageSize = 10,
  rowIdGetter,
  height = 600,
  minHeight = 400,
  maxHeight,
  loading: loadingProp,
  checkboxSelection = false,
  onRowClick,
  className,
  query,
  emptyFallback,
  localeText,
  slots,
  slotProps,
  ...props
}: MuiBaseTableProps<T>) => {
  const [page, setPage] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(initialPageSize);
  const [sortModel, setSortModel] = useState<TypedSortModel<T>>([]);

  const [rows, setRows] = useState<T[]>(rowsProp ?? []);
  const [total, setTotal] = useState<number>(
    totalProp ?? rowsProp?.length ?? 0,
  );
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

  const boxStyle = useMemo(() => {
    const style: React.CSSProperties = {
      width: "100%",
      display: "flex",
      flexDirection: "column",
    };

    if (height !== undefined) {
      style.height = typeof height === "number" ? `${height}px` : height;
    }

    if (minHeight !== undefined) {
      style.minHeight =
        typeof minHeight === "number" ? `${minHeight}px` : minHeight;
    }

    if (maxHeight !== undefined) {
      style.maxHeight =
        typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight;
    }

    return style;
  }, [height, minHeight, maxHeight]);

  const dataGridStyle = useMemo(
    () => ({
      height: "100%",
      width: "100%",
    }),
    [],
  );

  // Componente customizado para exibir quando não há linhas
  const NoRowsOverlayComponent = useMemo(() => {
    if (!emptyFallback) return undefined;

    return () => (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          p: 2,
          boxSizing: "border-box",
        }}
      >
        {emptyFallback}
      </Box>
    );
  }, [emptyFallback]);

  // Combinação de slots customizados com o NoRowsOverlaycaso necessário
  const finalSlots = useMemo(() => {
    return {
      ...(NoRowsOverlayComponent
        ? { noRowsOverlay: NoRowsOverlayComponent }
        : {}),
      ...(slots ?? {}),
    };
  }, [NoRowsOverlayComponent, slots]);

  // Locale text combinado
  const finalLocale = useMemo(() => {
    return { ...defaultMuiTablePtBrLocaleText, ...(localeText ?? {}) };
  }, [localeText]);

  return (
    <Box className={className} sx={boxStyle}>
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
        onRowClick={(params: GridRowParams<T>) =>
          onRowClick && onRowClick(params.row)
        }
        density="comfortable"
        sx={{
          border: "none",
          ".MuiDataGrid-columnHeader": {
            background: "#fbfbfb",
            fontWeight: 600,
          },
          ".MuiDataGrid-cell:focus": {
            outline: "none",
          },
          ".MuiDataGrid-row:hover": {
            backgroundColor: "#f9fafb",
          },
        }}
        disableRowSelectionOnClick
        style={dataGridStyle}
        localeText={finalLocale}
        slots={finalSlots}
        slotProps={slotProps}
        {...props}
      />
    </Box>
  );
};

export default MuiBaseTable;
