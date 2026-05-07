import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";

export interface UserInvitationCardProps {
  invitation: UserInvitationData;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  className?: string;
}