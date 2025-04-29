import { SSOCredentials } from "@/types/auth/ProviderTypes";
import { UserRole } from "../../auth/UserRoleTypes";

export interface Request_SignUpArgs {
    name: string;
    email: string;
    password: string;
    role: UserRole;
}

export interface Request_CheckUserAccountArgs {
    email: string;
    role: UserRole;
}

export interface Request_CreateSessionArgs {
    idToken: string;
    sessionOnly: boolean;
}

export interface Request_SSOArgs {
    idToken: string;
    credentials: SSOCredentials;
    userRole: UserRole;
}