import { CompactAppUser } from "@/features/user/types/user.types";

export type UserProfilePillCardProps = {
    user: CompactAppUser;
    to?: string;
    onClick?: () => void;
    className?: string;
};