import { LegacyTemplateSortType } from "@/features/templates/types/template-mock-sort.types";

type Actions = {
};

export interface ReportTemplatesToolbarProps {
  sort: {
    selected: LegacyTemplateSortType;
    onChange: (v: LegacyTemplateSortType) => void;
  };
  actions: Actions;
}