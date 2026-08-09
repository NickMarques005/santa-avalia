
import { SSOCredentials } from "@/shared/types/auth/authProvider.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

export interface Request_SignUpArgs {
    name: string;
    username: string;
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

export interface Response_ResendAccountVerification {
    secondsLeft?: number;
}