export type ProviderId = "password" | "google.com" | "microsoft.com";

export type ProviderType = "google" | "microsoft" | "email&password";

export type SSOProvider = "google" | "microsoft" | "unisanta";

export interface SSOCredentials {
    email: string;
    name: string;
    avatar: string;
    uid: string;
}