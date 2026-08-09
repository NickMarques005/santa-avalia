import { EventStatus } from "@/features/events/types/event.structure.types";
export interface EventStatusBadgeProps {
  status: EventStatus;
  isPublished?: boolean;
  className?: string;
  showPublishState?: boolean;
  fullWidth?: boolean;
}
export interface CompleteEventStatusConfig {
  label: string;
  icon: ReactNode;
  variant: string;
  color: string;
}