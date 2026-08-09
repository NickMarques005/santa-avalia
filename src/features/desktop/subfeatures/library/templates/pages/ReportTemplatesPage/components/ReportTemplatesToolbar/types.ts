import { TemplateSortType } from "@/features/templates/constants/templateSortDropdown.options";

type Actions = {
};

export interface ReportTemplatesToolbarProps {
  sort: {
    selected: TemplateSortType;
    onChange: (v: TemplateSortType) => void;
  };
  actions: Actions;
}