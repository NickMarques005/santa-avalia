import type { ProjectDistributionItem } from "@/features/events/types/event-project.types";

export interface DistributionDonutProps {
  items: ProjectDistributionItem[];
  total: number;
  // Status em foco (hover) — os demais esmaecem
  activeStatus: string | null;
  onActiveChange: (status: string | null) => void;
}
