import { CompactEvaluationView } from "../../evaluations/types/evaluation.types";
import { DisciplineItem } from "../../disciplines/types/discipline.types";
import { CompactReportView } from "../../reports/types/report.types";
import { CompactProjectViewItemData } from "../../projects/types/project.item.types";
import { CompactFormView } from "../../form/types/form.item.types";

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
