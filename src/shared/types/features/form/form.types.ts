import { UserRole } from "@/shared/types/auth/userRole.types";

export type FormStatus = "draft" | "published";

export type FormType = 'single' | 'event';

export interface FormInvitation {
    id: string;
    senderId: string;
    senderName: string;
    senderAvatar?: string;
    senderRole: UserRole;
}

export interface FormUser {
    id: string;
    name: string;
    avatar?: string;
}

export interface FormActiveUser {
  id: string;
  name: string;
  avatar?: string;
}

export interface FormattedProjectForm extends Form {
  projectName: string;
  eventName?: string;
  activeUsers: FormActiveUser[];
}

export interface FormStructure {
    title: string;
    description?: string;
    sections: FormSection[];
    createdBy: string[];
    updatedBy?: string[];
}

export interface Form extends FormStructure {
    id: string;
    type: FormType;
    eventId?: string;
    projectId?: string;
    isPublished: boolean;
    publishedBy?: string;
    createdAt: string;
    updatedAt: string;
    status: FormStatus;
}

export interface FormTemplate extends FormStructure {
    id: string;
    templateAddedBy?: FormUser;
    createdAt?: string;
    updatedAt?: string;
}

export interface FormSection {
    id: string;
    title: string;
    description?: string;
    questions: FormQuestion[];
    order: number;
}

export type FormQuestionType =
    | "short_text"      // Resposta curta
    | "long_text"       // Parágrafo
    | "multiple_choice" // Escolha única
    | "checkboxes"      // Múltipla escolha
    | "dropdown"        // Seleção em lista
    | "linear_scale"    // Escala (ex.: 1 a 5)
    | "date"            // Data
    | "time";           // Hora

export interface FormQuestion {
    id: string;
    question: string;
    type: FormQuestionType;
    isRequired: boolean;
    options?: string[];      // Para múltipla escolha, dropdown, checkboxes
    order: number;
    scale?: {
        min: number;
        max: number;
        minLabel?: string;
        maxLabel?: string;
    };                       // Para linear_scale
}