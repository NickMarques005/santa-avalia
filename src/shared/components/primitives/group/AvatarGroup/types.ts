import { AvatarGroupMember } from "@/shared/types/components/avatar.types";

export interface AvatarGroupProps {
  members: AvatarGroupMember[];
  maxVisible?: number;
  label?: string;
  hasLabel?: boolean;
  singleMemberLabel?: string;
  multipleMembersLabel?: string;
  noMembersLabel?: string;
  size?: number;
  style?: React.CSSProperties;
}
