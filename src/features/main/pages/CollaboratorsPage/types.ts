import type { AppUser } from "@/features/user/types/user.types";

export interface UserProfileActions {
    onView: ((id: string, username?: string) => void) | undefined;
    onAddToEvent: ((user: AppUser) => void) | undefined;
}