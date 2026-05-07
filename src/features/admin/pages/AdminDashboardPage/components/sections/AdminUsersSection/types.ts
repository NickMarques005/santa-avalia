import { AppUser } from "@/shared/types/user/user.types";

export interface AdminUsersSectionProps {
    users: AppUser[];
    onViewAll?: () => void;
}