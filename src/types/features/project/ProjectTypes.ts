import { FormStructure } from "../form/FormTypes";

export interface Project {
    id: string;
    name: string;
    description?: string;
    groupMembers: ProjectGroupMember[];
    form?: FormStructure;
}

export interface ProjectGroupMember {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}