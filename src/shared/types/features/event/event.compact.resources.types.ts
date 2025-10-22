import { CompactProjectView } from "../project/project.types";
import { CompactEvaluationView } from "../evaluation/evaluation.types";
import { CompactDisciplineView } from "../discipline/discipline.types";
import { CompactReportView } from "../report/report.types";

export interface EventCompactResources {
  projects: {
    items: CompactProjectView[];
    total: number;
  };
  evaluations: {
    items: CompactEvaluationView[];
    total: number;
  };
  disciplines: {
    items: CompactDisciplineView[];
    total: number;
  };
  reports: {
    items: CompactReportView[];
    total: number;
  };
}