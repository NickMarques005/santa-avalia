import { CompactEvaluationView } from "../evaluation/evaluation.types";
import { DisciplineItem } from "../discipline/discipline.types";
import { CompactReportView } from "../report/report.types";
import { CompactProjectViewItemData } from "../project/project.item.types";
import { CompactFormView } from "../form/form.item.types";

export interface EventCompactResources {
  projects: {
    items: CompactProjectViewItemData[];
    total: number;
  };
  evaluations: {
    items: CompactEvaluationView[];
    total: number;
  };
  forms: {
    items: CompactFormView[];
    total: number;
  };
  disciplines: {
    items: DisciplineItem[];
    total: number;
  };
  reports: {
    items: CompactReportView[];
    total: number;
  };
}
