import { AvatarGroupMember } from "@/types/components/avatar";

export interface AvatarGroupProps {
    members: AvatarGroupMember[];
    maxVisible?: number;
    label?: string;
    size?: number;
}