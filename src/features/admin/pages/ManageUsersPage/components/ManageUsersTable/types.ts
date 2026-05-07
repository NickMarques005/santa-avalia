import { AppUser } from "@/shared/types/user/user.types";
import { GridColDef, GridColumnVisibilityModel } from "@mui/x-data-grid";

export interface ManageUsersTableProps {
  columns: GridColDef<AppUser>[];
  users: AppUser[];
  isLoading?: boolean;
  onRowClick?: (user: AppUser) => void;
  height?: number | string;
  maxHeight?: number | string;
  isFilterActive?: boolean;
  columnVisibilityModel?:  GridColumnVisibilityModel;
  deletingId?: string | null;
  isTabletDown?: boolean;
}