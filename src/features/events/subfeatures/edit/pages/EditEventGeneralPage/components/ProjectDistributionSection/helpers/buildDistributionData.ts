import type { EventGeneralProjects } from "@/features/events/types/event.general.types";
import type { ProjectDistributionData } from "@/features/events/types/event-project.types";
import { PROJECT_STATUS_DISPLAY } from "../constants/projectStatus.constants";

// Resposta do backend → o que o donut, a legenda e o card de cobertura consomem.
export function buildDistributionData(projects: EventGeneralProjects): ProjectDistributionData {
  const { total, distribution, evaluatorCoverage } = projects;

  return {
    total,
    distribution: distribution.map((bucket) => ({
      status: bucket.status,
      label: PROJECT_STATUS_DISPLAY[bucket.status].label,
      color: PROJECT_STATUS_DISPLAY[bucket.status].color,
      count: bucket.count,
      percentage: bucket.percentage,
    })),
    evaluatorCoverage: {
      percentage: evaluatorCoverage.percentage,
      assignedProjects: evaluatorCoverage.covered,
      unassignedProjects: evaluatorCoverage.uncovered,
      totalProjects: evaluatorCoverage.total,
    },
  };
}
