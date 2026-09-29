import { useEffect, useState, useMemo, useCallback } from "react";
import { Box } from "@mui/material";
import {
  DataGrid,
  GridSortModel,
  GridRowParams,
  GridPaginationModel,
  GridToolbarContainer,
} from "@mui/x-data-grid";
import { MuiBaseTableProps, TypedSortModel } from "./types";
import React from "react";
import { defaultMuiTablePtBrLocaleText } from "@/shared/constants/component/mui-table.map.locale-text";
import TablePagination from "@/shared/components/navigation/pagination/TablePagination";
import styles from "./MuiBaseTable.module.scss";

export type TableLoadingVariant = "both" | "skeleton" | "linear-progress";

// Esquemas de cor para o loading linear-progress
export type TableLoadingScheme = "primary" | "admin";

// Tokens de cor por scheme
const LOADING_SCHEME_TOKENS: Record<
  TableLoadingScheme,
  { bar: string; track: string }
> = {
  primary: { bar: "#e53935", track: "#ffcdd2" }, // vermelho
  admin: { bar: "#1976d2", track: "#bbdefb" }, // azul
};

// Overrides visuais opcionais expostos pelo consumidor
export interface TableStyleOverrides {
  // cor de fundo do header das colunas
  columnHeaderBackground?: string;
  // cor do hover nas rows
  rowHoverBackground?: string;
  // cor de fundo das rows pares (zebra) — opcional
  rowEvenBackground?: string;
  // borda da tabela inteira
  borderColor?: string;
}

export type TableLoadingVariant_ = TableLoadingVariant;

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
  paginationMode: paginationModeProp,
  paginationModel: paginationModelProp,
  onPaginationModelChange: onPaginationModelChangeProp,
  topPagination = false,
  loadingVariant = "both",
  // novos props
  loadingScheme,
  styleOverrides,
  ...props
}: MuiBaseTableProps<T> & {
  topPagination?: boolean;
  loadingVariant?: TableLoadingVariant;
  /** Esquema de cor do linear-progress. Se omitido, usa o estilo padrão do MUI. */
  loadingScheme?: TableLoadingScheme;
  /** Overrides visuais pontuais sem precisar repetir sx em todo lugar. */
  styleOverrides?: TableStyleOverrides;
}) => {
  const isServerMode =
    paginationModeProp === "server" || paginationModelProp !== undefined;

  const [internalPage, setInternalPage] = useState<number>(0);
  const [internalPageSize, setInternalPageSize] =
    useState<number>(initialPageSize);
  const [sortModel, setSortModel] = useState<TypedSortModel<T>>([]);
  const [rows, setRows] = useState<T[]>(rowsProp ?? []);
  const [total, setTotal] = useState<number>(
    totalProp ?? rowsProp?.length ?? 0,
  );
  const [loading, setLoading] = useState<boolean>(loadingProp ?? false);

  const resolvedPaginationModel = useMemo<GridPaginationModel>(
    () =>
      isServerMode
        ? (paginationModelProp ?? { page: 0, pageSize: initialPageSize })
        : { page: internalPage, pageSize: internalPageSize },
    [
      isServerMode,
      paginationModelProp,
      initialPageSize,
      internalPage,
      internalPageSize,
    ],
  );

  const handlePaginationModelChange = useCallback(
    (model: GridPaginationModel) => {
      if (isServerMode) {
        onPaginationModelChangeProp?.(model);
      } else {
        setInternalPage(model.page);
        setInternalPageSize(model.pageSize);
      }
    },
    [isServerMode, onPaginationModelChangeProp],
  );

  useEffect(() => {
    if (fetchRows) return;
    setRows(rowsProp ?? []);
    setTotal(totalProp ?? rowsProp?.length ?? 0);
    if (typeof loadingProp === "undefined") setLoading(false);
  }, [rowsProp, totalProp, fetchRows, loadingProp]);

  useEffect(() => {
    if (!fetchRows) return;
    let mounted = true;
    setLoading(true);

    fetchRows({
      page: resolvedPaginationModel.page,
      pageSize: resolvedPaginationModel.pageSize,
      sortModel,
      query,
    })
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
  }, [
    fetchRows,
    resolvedPaginationModel.page,
    resolvedPaginationModel.pageSize,
    sortModel,
    query,
  ]);

  useEffect(() => {
    if (typeof loadingProp !== "undefined") setLoading(loadingProp);
  }, [loadingProp]);

  const getRowId = (r: T) => {
    if (rowIdGetter) return rowIdGetter(r);
    return r.id ?? JSON.stringify(r);
  };

  const resolvedRows = isServerMode ? (rowsProp ?? []) : rows;
  const resolvedTotal = isServerMode
    ? (totalProp ?? 0)
    : (total ?? rows.length);

  const totalPages = Math.max(
    1,
    Math.ceil(resolvedTotal / resolvedPaginationModel.pageSize),
  );

  const TopPaginationToolbar = useCallback(() => {
    if (!topPagination) return null;
    return (
      <GridToolbarContainer
        sx={{
          justifyContent: "flex-end",
          px: 1,
          py: 0.5,
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <TablePagination
          currentPage={resolvedPaginationModel.page + 1}
          totalPages={totalPages}
          totalItems={resolvedTotal}
          pageSize={resolvedPaginationModel.pageSize}
          onPageChange={(page) =>
            handlePaginationModelChange({
              ...resolvedPaginationModel,
              page: page - 1,
            })
          }
          disabled={loading}
        />
      </GridToolbarContainer>
    );
  }, [
    topPagination,
    resolvedPaginationModel,
    totalPages,
    resolvedTotal,
    loading,
    handlePaginationModelChange,
  ]);

  const boxStyle = useMemo(() => {
    const style: React.CSSProperties = {
      width: "100%",
      display: "flex",
      flexDirection: "column",
    };
    if (height !== undefined)
      style.height = typeof height === "number" ? `${height}px` : height;
    if (minHeight !== undefined)
      style.minHeight =
        typeof minHeight === "number" ? `${minHeight}px` : minHeight;
    if (maxHeight !== undefined)
      style.maxHeight =
        typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight;
    return style;
  }, [height, minHeight, maxHeight]);

  const dataGridStyle = useMemo(() => ({ height: "100%", width: "100%" }), []);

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

  const baseSlotProps = useMemo(() => {
    const resolvedVariant =
      loadingVariant === "both" || loadingVariant === "linear-progress"
        ? "linear-progress"
        : "skeleton";

    return {
      loadingOverlay: {
        variant: resolvedVariant as
          | "skeleton"
          | "linear-progress"
          | "circular-progress",
        noRowsVariant: (loadingVariant === "linear-progress"
          ? "linear-progress"
          : "skeleton") as "skeleton" | "linear-progress" | "circular-progress",
      },
    };
  }, [loadingVariant]);

  const finalSlotProps = useMemo(
    () => ({ ...baseSlotProps, ...(slotProps ?? {}) }),
    [baseSlotProps, slotProps],
  );

  const finalSlots = useMemo(() => {
    const base: Record<string, unknown> = {
      noRowsOverlay: NoRowsOverlayComponent ?? undefined,
    };
    if (topPagination) base.toolbar = TopPaginationToolbar;
    return { ...base, ...(slots ?? {}) };
  }, [NoRowsOverlayComponent, TopPaginationToolbar, topPagination, slots]);

  const finalLocale = useMemo(
    () => ({ ...defaultMuiTablePtBrLocaleText, ...(localeText ?? {}) }),
    [localeText],
  );

  const dataGridSx = useMemo(
    () => ({
      border: "none",
      ".MuiDataGrid-columnHeader": {
        background: styleOverrides?.columnHeaderBackground ?? "#fbfbfb",
        fontWeight: 600,
      },
      ".MuiDataGrid-columnHeader:focus, .MuiDataGrid-columnHeader:focus-within":
        {
          outline: "none",
        },
      ".MuiDataGrid-cell:focus, .MuiDataGrid-cell:focus-within": {
        outline: "none",
      },
      ".MuiDataGrid-row": {
        cursor: onRowClick ? "pointer" : "default",
      },
      ".MuiDataGrid-row:hover": {
        backgroundColor: styleOverrides?.rowHoverBackground ?? "#f9fafb",
      },
      // cores do linear-progress via seletor CSS — não afeta skeleton nem background do overlay
      ...(loadingScheme
        ? {
            "& .MuiLinearProgress-root": {
              backgroundColor: LOADING_SCHEME_TOKENS[loadingScheme].track,
            },
            "& .MuiLinearProgress-bar": {
              backgroundColor: LOADING_SCHEME_TOKENS[loadingScheme].bar,
            },
          }
        : {}),
      ...(styleOverrides?.rowEvenBackground
        ? {
            ".MuiDataGrid-row:nth-of-type(even)": {
              backgroundColor: styleOverrides.rowEvenBackground,
            },
          }
        : {}),
      ...(styleOverrides?.borderColor
        ? { border: `1px solid ${styleOverrides.borderColor}` }
        : {}),
    }),
    [styleOverrides, loadingScheme, onRowClick],
  );

  return (
    <Box className={className} sx={boxStyle}>
      <DataGrid<T>
        rows={resolvedRows}
        rowCount={resolvedTotal}
        columns={columns}
        pagination
        paginationMode={
          isServerMode ? "server" : fetchRows ? "server" : "client"
        }
        paginationModel={resolvedPaginationModel}
        onPaginationModelChange={handlePaginationModelChange}
        pageSizeOptions={pageSizeOptions}
        sortingMode={isServerMode || fetchRows ? "server" : "client"}
        filterMode={isServerMode || fetchRows ? "server" : "client"}
        sortModel={sortModel as GridSortModel}
        onSortModelChange={(sm) => setSortModel(sm as TypedSortModel<T>)}
        loading={loading}
        checkboxSelection={checkboxSelection}
        getRowId={getRowId}
        onRowClick={(params: GridRowParams<T>) =>
          onRowClick && onRowClick(params.row)
        }
        hideFooter={topPagination}
        density="comfortable"
        sx={dataGridSx}
        disableRowSelectionOnClick
        className={styles.tableScroll}
        style={dataGridStyle}
        localeText={finalLocale}
        slots={finalSlots as never}
        slotProps={finalSlotProps}
        {...props}
      />
    </Box>
  );
};

export default MuiBaseTable;
