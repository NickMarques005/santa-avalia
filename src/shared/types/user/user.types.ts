import { ProviderType } from "../auth/authProvider.types";
import { UserRole } from "../auth/userRole.types";

export interface UserData {
    id: string;
    uid: string;
    name: string;
    username: string;
    email: string;
    role: UserRole;
    isEmailVerified?: boolean;
    provider?: ProviderType;
    avatar?: string;
    avatarId?: string | null;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface AppUser {
    id: string;
    username: string;
    email: string;
    name: string;
    avatar?: string;
    role: UserRole;
    recentEvents?: string[];
}
