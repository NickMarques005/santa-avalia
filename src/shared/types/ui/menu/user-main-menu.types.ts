export type UserMainOptionKey = "home" | "my-evaluations" | "my-events" | "settings" | "profile" | "logout";

export interface UserMainOption {
    name: string;
    icon: string;
    key: UserMainOptionKey;
}