import { AppUser } from "@/shared/types/user/user.types";

export type UserProfileCardProps = {
    user: AppUser;
    variant?: "list" | "grid";
    onView?: (id: string, username: string) => void;
    onAddToEvent?: (id: string) => void;
};