import type { SearchInputControls, FilterControls } from "@/shared/types/controls/control.types";
import type { SessionStatusFilterValue } from "../../hooks/useSessionsFilterControls";

export interface EditEventSessionControlsProps {
  searchControls: SearchInputControls;
  statusFilterControls: FilterControls<SessionStatusFilterValue>;
  resultCount: number;
  totalCount: number;
  isFilterActive: boolean;
  className?: string;
}
