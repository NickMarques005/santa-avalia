import type { LiveEventProjectItem } from "@/features/events/types/event.live.project.types";

export interface LiveEventProjectCardProps {
  project: LiveEventProjectItem;
  onClick?: (project: LiveEventProjectItem) => void;
  className?: string;
}
