import { CompactAppUser } from "@/shared/types/user/user.types";

export type UserProfilePillCardProps = {
    user: CompactAppUser;
    to?: string;
    onClick?: () => void;
    className?: string;
};