import { ProviderType } from "../auth/ProdiverTypes";
import { UserRole } from "../auth/UserRoleTypes";


export interface UserData {
    uid: string;
    name: string;
    email: string;
    role: UserRole;
    isEmailVerified?: boolean;
    provider?: ProviderType;
    avatar?: string;
    createdAt?: Date;
    updatedAt?: Date;
}