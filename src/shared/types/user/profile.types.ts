import { UserRole } from "../auth/userRole.types";

export interface ProfileData {
    username?: string;
    name: string;
    email?: string;
    avatar?: string;
    role: UserRole;
}

export type ViewedProfile = ProfileData;