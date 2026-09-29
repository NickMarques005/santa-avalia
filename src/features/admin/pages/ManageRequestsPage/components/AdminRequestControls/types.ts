import { InvitationSortType } from "@/features/admin/types/adminRequest.filters.types";
import { InvitationFilterType } from "@/features/invitation/constants/userInvitationFilterDropdown.options";
import { RequestStatusFilterType } from "@/features/request/types/request.types";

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