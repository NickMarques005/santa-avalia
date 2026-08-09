import { RequestStatusFilterType } from "@/features/admin/constants/requestStatusDropdown.constants";
import { InvitationFilterType } from "@/features/invitation/constants/userInvitationFilterDropdown.options";
import { InvitationSortType } from "@/features/invitation/constants/userInvitationSortDropdown.options";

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