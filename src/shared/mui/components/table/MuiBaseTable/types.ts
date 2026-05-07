import {
  DataGridProps,
  GridColDef,
  GridLocaleText,
  GridSlots,
} from "@mui/x-data-grid";
import React from "react";

export type FetchMuiTableResult<T> = { rows: T[]; total: number };

export interface FetchMuiTableParams<T> {
  page: number;
  pageSize: number;
  sortModel: { field: keyof T; sort: "asc" | "desc" }[];
  filters?: Partial<Record<keyof T, string | number | boolean>>;
  query?: string;
}

export type TypedSortModel<T> = { field: keyof T; sort: "asc" | "desc" }[];

export type MuiBaseTableProps<T extends { id?: string }> = Omit<
  DataGridProps,
  | "columns"
  | "rows"
  | "loading"
  | "checkboxSelection"
  | "localeText"
  | "slots"
  | "slotProps"
  | "onRowClick"
> & {
  columns: GridColDef[];
  fetchRows?: (
    params: FetchMuiTableParams<T>,
  ) => Promise<FetchMuiTableResult<T>>;
  rows?: T[];
  total?: number;
  pageSizeOptions?: number[];
  initialPageSize?: number;
  rowIdGetter?: (row: T) => string;
  height?: number | string;
  minHeight?: number | string;
  maxHeight?: number | string;

  loading?: boolean;
  checkboxSelection?: boolean;
  onRowClick?: (row: T) => void;
  className?: string;
  query?: string;

  emptyFallback?: React.ReactNode;
  localeText?: Partial<GridLocaleText>;
  slots?: Partial<GridSlots>;
  slotProps?: Record<string, unknown>;
};
