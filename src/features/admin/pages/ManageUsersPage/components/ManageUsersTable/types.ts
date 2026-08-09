import { AppUser } from "@/features/user/types/user.types";
import { GridColDef, GridColumnVisibilityModel } from "@mui/x-data-grid";

export interface ManageUsersTableProps {
  columns: GridColDef<AppUser>[];
  users: AppUser[];
  totalItems: number;
  isLoading?: boolean;
  onRowClick?: (user: AppUser) => void;
  height?: number | string;
  maxHeight?: number | string;
  isFilterActive?: boolean;
  columnVisibilityModel?: GridColumnVisibilityModel;
  deletingId?: string | null;
  deletingIds?: Set<string>;
  isTabletDown?: boolean;
}
