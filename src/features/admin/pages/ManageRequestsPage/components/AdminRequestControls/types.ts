import { RequestStatusFilterType } from "@/features/admin/constants/requestStatusDropdown.constants";
import { InvitationFilterType } from "@/shared/constants/options/dropdown/invitation/userInvitationFilterDropdown.options";
import { InvitationSortType } from "@/shared/constants/options/dropdown/invitation/userInvitationSortDropdown.options";

export interface AdminRequestControlsProps {
  sortBy: InvitationSortType;
  onSortChange: (value: InvitationSortType) => void;
  filterBy: InvitationFilterType;
  onFilterChange: (value: InvitationFilterType) => void;
  statusFilter: RequestStatusFilterType;
  onStatusFilterChange: (value: RequestStatusFilterType) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  className?: string;
}