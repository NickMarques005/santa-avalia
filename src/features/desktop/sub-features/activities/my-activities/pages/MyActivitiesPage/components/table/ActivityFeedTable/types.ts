import { FetchMuiTableParams, FetchMuiTableResult } from "@/shared/mui/components/table/MuiBaseTable/types";
import { FeedActivity } from "@/shared/types/features/activity/activity.types";
import { GridColDef } from "@mui/x-data-grid";

export interface ActivityFeedTableProps {
  columns: GridColDef<FeedActivity>[];
  fetchRows: ((params: FetchMuiTableParams<FeedActivity>) => Promise<FetchMuiTableResult<FeedActivity>>)
  query?: string;
  height?: number | string;
  initialPageSize?: number;
  pageSizeOptions?: number[];
  onRowClick?: (row: FeedActivity) => void;
};