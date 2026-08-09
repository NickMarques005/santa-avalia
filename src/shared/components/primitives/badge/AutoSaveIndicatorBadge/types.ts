import { AutoSaveStatus } from "@/features/form/types/form.response.types";

export interface AutoSaveIndicatorBadgeProps {
  status: AutoSaveStatus;
  lastSavedAt: string | null;
  className?: string;
  showTimestamp?: boolean;
  compact?: boolean;
}