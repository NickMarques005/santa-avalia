import { ProviderType } from "../auth/authProvider";
import { UserRole } from "../auth/userRole";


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