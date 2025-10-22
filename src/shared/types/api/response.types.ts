export type ErrorCode = "SESSION_EXPIRED" | "UNAUTHORIZED_ROLE";

export interface Response<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
    type?: string;
}