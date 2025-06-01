import { Form } from "../form/FormTypes";

export interface Project {
    _id: string;
    name: string;
    description?: string;
    groupMembers: ProjectGroupMember[];
    form?: Form;
    eventId: string;
    disciplineIds?: string[];
    grade: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface ProjectGroupMember {
    _id: string;
    name: string;
    email: string;
    avatar?: string;
}