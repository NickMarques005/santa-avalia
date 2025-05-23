import { UserRole } from "@/types/auth/UserRoleTypes";

export interface FormInvitation {
    senderId: string;
    senderName: string;
    senderAvatar?: string;
    senderRole: UserRole;
}

export interface FormStructure {
    id: string;
    title: string;
    description?: string;
    sections: FormSection[];
}

export interface FormSection {
    id: string;
    title: string;
    description?: string;
    questions: FormQuestion[];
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
    scale?: {
        min: number;
        max: number;
        minLabel?: string;
        maxLabel?: string;
    };                       // Para linear_scale
}