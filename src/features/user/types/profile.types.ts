import { UserRole } from "../../../shared/types/auth/userRole.types";

export interface ProfileData {
    username?: string;
    name: string;
    email?: string;
    avatar?: string;
    role: UserRole;
}

export type ViewedProfile = ProfileData;