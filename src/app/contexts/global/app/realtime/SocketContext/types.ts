import type { NotificationStructure } from "@/shared/types/features/notification/notification.types";

// Eventos que o servidor envia ao cliente
export interface ServerToClientEvents {
  // Notificações
  "notification:new": (notification: NotificationStructure) => void;

  // Form builder - awareness de colaboração
  "form:awareness": (data: FormAwarenessData) => void;

  // Avaliação - scores consolidados em tempo real
  "evaluation:update": (data: EvaluationUpdateData) => void;

  // Chat (futuro)
  "chat:message": (data: ChatMessageData) => void;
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

  // Chat (futuro)
  "chat:join": (data: { conversationId: string }) => void;
  "chat:leave": (data: { conversationId: string }) => void;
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

export interface ChatMessageData {
  conversationId: string;
  messageId: string;
  senderId: string;
  preview: string;
  createdAt: string;
}
