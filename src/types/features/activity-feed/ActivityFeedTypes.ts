export interface ActivityFeedItem {
    _id: string;
    userId: string;
    message: string;
    entityType: ActivityEntityType;  // Tipo da entidade relacionada
    entityId: string;                // ID da entidade
    createdAt: string;
}

export type ActivityEntityType = 
    | "project"
    | "event"
    | "manage-user"
    | "evaluation"
    | "form"
    | "form-builder"
    | "form-chat"
    | "settings"
    | "evaluation";