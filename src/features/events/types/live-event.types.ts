export interface LiveEventCompactItem {
  id: string;
  slug: string;
  name: string;
  status: "upcoming" | "in_progress" | "completed" | "cancelled";
  description?: string;
  // URL da imagem — sem imagem real ainda, renderiza placeholder
  image?: string;
  memberCount: number;
  // quantos estão participando agora (só relevante quando in_progress)
  activeCount?: number;
  hasNotification?: boolean;
  notificationCount?: number;
}
