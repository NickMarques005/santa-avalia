import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";

export interface UserInvitationListProps {
  invitations: UserInvitationData[];
  isLoading?: boolean;
  isFilterActive?: boolean;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  className?: string;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}