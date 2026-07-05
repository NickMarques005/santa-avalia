export type SidebarPendingIconType = "user_group" | "document" | "mail";
 
export interface SidebarPendingItem {
  id: string;
  iconType: SidebarPendingIconType;
  title: string;
  timeAgo: string;
}
 
// Recent activity item for sidebar (simplified)
export interface SidebarRecentActivity {
  id: string;
  actorName?: string;
  actorAvatar?: string | null;
  actionText: string;
  entityName: string;
  timeAgo: string;
}
 
// Aggregated stats for the header
export interface AvailableEventsStats {
  total: number;
  published: number;
  startingSoon: number;
}

// Upcoming event for sidebar (authenticated user context)
export interface UpcomingAuthEventItem {
  id: string;
  name: string;
  startDate: string; // ISO 8601
  daysUntil: number;
}