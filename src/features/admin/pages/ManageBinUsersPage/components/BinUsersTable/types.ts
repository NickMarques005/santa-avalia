import { GridColDef, GridColumnVisibilityModel } from "@mui/x-data-grid";
import { AppUser } from "@/shared/types/user/user.types";

export interface BinUsersTableProps {
  columns: GridColDef<AppUser>[];
  columnVisibilityModel?: GridColumnVisibilityModel;
  users: AppUser[];
  isLoading?: boolean;
  onRowClick?: (user: AppUser) => void;
  height?: string | number;
  maxHeight?: string | number;
  isFilterActive?: boolean;
  deletingId?: string | null;
  restoringId?: string | null;
  isTabletDown?: boolean;
}