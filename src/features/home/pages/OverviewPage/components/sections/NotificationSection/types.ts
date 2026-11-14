// Forma mínima que o card da Visão Geral exibe (ainda alimentado por mock, não pela API de notificações).
export interface NotificationSectionItem {
    id: string;
    title: string;
    message?: string;
    read: boolean;
    readAt?: string | null;
    new?: boolean;
    createdAt: string;
    properties: { type: string; content?: unknown };
}

export interface NotificationSectionProps {
    notifications: NotificationSectionItem[];
}