import type { ProjectDistributionItem } from "@/features/events/types/event-project.types";

export interface DistributionLegendProps {
  items: ProjectDistributionItem[];
  activeStatus: string | null;
  onActiveChange: (status: string | null) => void;
}
