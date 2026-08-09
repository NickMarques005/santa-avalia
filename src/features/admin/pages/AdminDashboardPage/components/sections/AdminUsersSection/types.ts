import { AppUser } from "@/features/user/types/user.types";

export interface AdminUsersSectionProps {
    users: AppUser[];
    onViewAll?: () => void;
}