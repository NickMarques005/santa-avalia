import { FormSection, FormStatus, FormType, FormUser } from "./form.types";

export interface EventFormItemData {
  id: string;
  type: FormType; // normalmente "event"
  title: string;
  description?: string;
  sections?: FormSection[]; // opcional, pois geralmente não será renderizado no card
  eventId: string;
  projectId: string;
  projectName: string;
  eventName: string;
  isPublished: boolean;
  status: FormStatus;
  createdAt: string;
  updatedAt: string;

  createdBy: FormUser;
  publishedBy?: FormUser;
  activeUsers?: FormUser[];
}

// Representação simplificada de um formulário disponível para importação
export interface ImportableFormItem {
  id: string;
  title: string;
  formSnapshotUrl?: string;
  type: FormType;
  createdAt: string;
  updatedAt: string;
  questionsCount: number;
  // Metadata adicional para eventos
  eventName?: string;
  eventId?: string;
  projectName?: string;
}

/**
 * DTO leve de formulário recente para o dashboard.
 * Retornado por GET /forms/recent
 * Backend limita a 4 registros, ordenado por lastEditedAt desc.
 */
export interface RecentFormItemData {
    formId: string;
    title: string;
    eventId: string;
    eventName: string;
    fieldCount: number;
    lastEditedAt: string; // ISO 8601
}

export interface CompactFormView {
  id: string;
  title: string;
  avatarUrl?: string;
}