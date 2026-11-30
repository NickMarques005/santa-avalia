import { AutoSaveStatus } from "@/shared/types/form/form.response.types";

export interface AutoSaveIndicatorBadgeProps {
  status: AutoSaveStatus;
  lastSavedAt: string | null;
  className?: string;
  showTimestamp?: boolean;
  compact?: boolean;
}