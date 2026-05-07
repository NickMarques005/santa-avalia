import { InvitationFilterType } from "@/shared/constants/options/dropdown/invitation/userInvitationFilterDropdown.options";
import { InvitationSortType } from "@/shared/constants/options/dropdown/invitation/userInvitationSortDropdown.options";

export interface UserInvitationControlsProps {
  sortBy: InvitationSortType;
  onSortChange: (value: InvitationSortType) => void;
  filterBy: InvitationFilterType;
  onFilterChange: (value: InvitationFilterType) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  className?: string;
}