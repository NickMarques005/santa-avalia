import { UserData } from "@/types/user/UserTypes";

export interface EventStructure {
    id: string;
    name: string;
    description?: string;
    date?: string;
    location?: string;
    image?: string;
    members: UserData[];
    isPublished: boolean;
}