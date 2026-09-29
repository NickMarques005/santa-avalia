import type { LiveEventProjectItem } from "@/features/events/types/event.live.project.types";

export interface MobileLiveEventProjectListCardProps {
  project: LiveEventProjectItem;
  onClick?: (project: LiveEventProjectItem) => void;
  className?: string;
}
