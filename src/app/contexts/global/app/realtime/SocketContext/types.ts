import type { NotificationStructure } from "@/features/notifications/types/notification.types";

// Eventos que o servidor envia ao cliente
export interface ServerToClientEvents {
  // Notificações
  "notification:new": (notification: NotificationStructure) => void;

  // Form builder - awareness de colaboração
  "form:awareness": (data: FormAwarenessData) => void;

  // Avaliação - scores consolidados em tempo real
  "evaluation:update": (data: EvaluationUpdateData) => void;
}

// Eventos que o cliente envia ao servidor
export interface ClientToServerEvents {
  // Notificações
  subscribeNotifications: (userId: string) => void;

  // Form builder
  "form:join": (data: { formId: string; userId: string }) => void;
  "form:leave": (data: { formId: string; userId: string }) => void;

  // Avaliação
  "evaluation:join": (data: { projectId: string; eventId: string }) => void;
  "evaluation:leave": (data: { projectId: string }) => void;
}

export interface AwarenessUser {
  userId: string;
  name: string;
  avatar?: string;
}

export interface FormAwarenessData {
  formId: string;
  activeUsers: AwarenessUser[];
}

export interface EvaluationUpdateData {
  projectId: string;
  scores: Record<string, number>;
  updatedBy: string;
}
