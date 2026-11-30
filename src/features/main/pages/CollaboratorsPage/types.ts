import type { AppUser } from "@/shared/types/user/user.types";

export interface UserProfileActions {
    onView: ((id: string, username?: string) => void) | undefined;
    onAddToEvent: ((user: AppUser) => void) | undefined;
}