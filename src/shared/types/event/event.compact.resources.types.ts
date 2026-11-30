import { CompactEvaluationView } from "../evaluation/evaluation.types";
import { DisciplineItem } from "../discipline/discipline.types";
import { CompactReportView } from "../report/report.types";
import { CompactProjectViewItemData } from "../project/project.item.types";
import { CompactFormView } from "../form/form.item.types";

// `restricted`: o backend não devolveu o recurso porque o usuário não tem
// permissão (ex.: visitante de evento público) — diferente de "ainda não há nenhum".
export interface EventCompactResourceBucket<T> {
  items: T[];
  total: number;
  restricted?: boolean;
}

// Recursos do resumo que têm listagem completa paginada (GET events/:id/view/resources/:type).
export interface EventCompactResourceItemMap {
  disciplines: DisciplineItem;
  forms: CompactFormView;
  evaluations: CompactEvaluationView;
  reports: CompactReportView;
}

export type EventCompactResourceType = keyof EventCompactResourceItemMap;

export interface EventCompactResources {
  projects: EventCompactResourceBucket<CompactProjectViewItemData>;
  evaluations: EventCompactResourceBucket<CompactEvaluationView>;
  forms: EventCompactResourceBucket<CompactFormView>;
  disciplines: EventCompactResourceBucket<DisciplineItem>;
  reports: EventCompactResourceBucket<CompactReportView>;
}
