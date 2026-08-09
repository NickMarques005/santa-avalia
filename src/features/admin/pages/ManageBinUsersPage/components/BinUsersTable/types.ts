import { AppUser } from "@/features/user/types/user.types";
import { GridColDef, GridColumnVisibilityModel } from "@mui/x-data-grid";

export interface BinUsersTableProps {
  columns:                GridColDef<AppUser>[];
  users:                  AppUser[];
  totalItems:             number;
  isLoading?:             boolean;
  onRowClick?:            (user: AppUser) => void;
  height?:                number | string;
  maxHeight?:             number | string;
  isFilterActive?:        boolean;
  columnVisibilityModel?: GridColumnVisibilityModel;
  // Individual
  deletingId?:   string | null;
  restoringId?:  string | null;
  // Em massa
  deletingIds?:  Set<string>;
  restoringIds?: Set<string>;
  isTabletDown?: boolean;
}