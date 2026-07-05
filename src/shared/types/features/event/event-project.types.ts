export interface ProjectDistributionItem {
  status: string;
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export interface EvaluatorCoverageData {
  percentage: number;
  assignedProjects: number;
  unassignedProjects: number;
  totalProjects: number;
}

export interface ProjectDistributionData {
  total: number;
  distribution: ProjectDistributionItem[];
  evaluatorCoverage: EvaluatorCoverageData;
}
