import { ProviderType } from "../auth/authProvider.types";
import { UserRole } from "../auth/userRole.types";

export type AppUserStatus = "pending" | "active" | "inactive";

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
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;
}

export interface AppUser {
    id: string;
    username?: string;
    email: string;
    name: string;
    avatar?: string;
    role: UserRole;
    recentEvents?: string[];
    status?: AppUserStatus;
    providers?: ProviderType[];
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string;
}

export interface CompactAppUser {
    id: string;
    username?: string;
    name: string;
    avatar?: string;
    role: UserRole;
}

export type CompactCollaborator = CompactAppUser;
