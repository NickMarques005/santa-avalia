export interface RecentFormCardProps {
  id: string;
  title: string;
  description?: string;
  type?: "single" | "event";
  status?: "published" | "draft" | "archived";
  updatedAt?: string;
  lastEditorName?: string;
  responsesCount?: number;
  onOpen?: (id: string) => void;
}
