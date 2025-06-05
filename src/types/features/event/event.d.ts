import { UserData } from "@/types/user/user";

export type EventStatus = "upcoming" | "in_progress" | "completed";

export interface AcademicEventStructure {
    _id: string;
    name: string;
    description?: string;
    startDate: string;
    endDate: string;
    location?: string;
    image?: string;
    members: UserData[];
    disciplines: Discipline[];
    projectIds: string[];
    isPublished: boolean;
    status?: EventStatus;
    createdAt?: string;
    updatedAt?: string;
}

export interface Discipline {
    _id: string;
    name: string;
    description?: string;
}