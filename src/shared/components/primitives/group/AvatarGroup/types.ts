import { AvatarGroupMember } from "@/shared/types/components/avatar.types";

export type AvatarGroupItem = AvatarGroupMember | string;

export interface AvatarGroupProps {
  members?: AvatarGroupItem[];
  count?: number;
  maxVisible?: number;
  label?: string;
  hasLabel?: boolean;
  singleMemberLabel?: string;
  multipleMembersLabel?: string;
  noMembersLabel?: string;
  size?: number;
  style?: React.CSSProperties;
  labelClassName?: string;
}