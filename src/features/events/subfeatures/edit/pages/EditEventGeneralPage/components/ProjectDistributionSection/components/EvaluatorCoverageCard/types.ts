import type { EvaluatorCoverageData } from "@/features/events/types/event-project.types";

export interface EvaluatorCoverageCardProps {
  coverage: EvaluatorCoverageData;
  onViewProjects: () => void;
}
