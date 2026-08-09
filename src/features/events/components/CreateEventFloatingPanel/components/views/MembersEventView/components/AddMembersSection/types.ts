import { AppUser } from "@/features/user/types/user.types";

export interface AddMembersSectionProps {
    onAddUsers: (users: AppUser[]) => void;
    excludedIds?: Set<string>;
    searchSource?: AppUser[] | ((q: string) => Promise<AppUser[]>);
}