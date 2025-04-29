export type ProviderType = "google" | "microsoft" | "email&password";

export interface SSOCredentials {
    email: string;
    name: string;
    avatar: string;
    uid: string;
}