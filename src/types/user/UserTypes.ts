import { ProviderType } from "../auth/ProviderTypes";
import { UserRole } from "../auth/UserRoleTypes";


export interface UserData {
    _id: string;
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