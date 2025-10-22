export interface UserProfileActions {
    onView: ((id: string, username: string) => void) | undefined;
    onAddToEvent: ((id: string) => void) | undefined;
}