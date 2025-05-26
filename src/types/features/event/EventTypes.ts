import { UserData } from "@/types/user/UserTypes";
import { Project } from "../project/ProjectTypes";

export type EventStatus = "upcoming" | "in_progress" | "completed";

export interface EventStructure {
    id: string;
    name: string;
    description?: string;
    startDate: string;
    endDate: string;
    location?: string;
    image?: string;
    members: UserData[];
    disciplines: Discipline[];
    isPublished: boolean;
    status?: EventStatus;
}

export interface Discipline {
    id: string;
    name: string;
    projects: Project[];
}