// Espelha `notification.preferences.types.ts` do back (categorias × canais).
export const NOTIFICATION_CATEGORIES = ["event", "invitation", "evaluation", "results", "task", "account"] as const;
export type NotificationCategory = (typeof NOTIFICATION_CATEGORIES)[number];

export const NOTIFICATION_CHANNELS = ["inApp", "push", "email"] as const;
export type NotificationChannel = (typeof NOTIFICATION_CHANNELS)[number];

export type ChannelPreferences = Record<NotificationChannel, boolean>;
export type CategoryPreferences = Record<NotificationCategory, ChannelPreferences>;

export interface NotificationPreferences {
  /** Chave geral: desligada = nenhuma push, independente da matriz. */
  pushEnabled: boolean;
  categories: CategoryPreferences;
}

export interface UpdateNotificationPreferencesValues {
  pushEnabled?: boolean;
  categories?: Partial<Record<NotificationCategory, Partial<ChannelPreferences>>>;
}
