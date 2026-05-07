import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";

type Actions = {};

export interface DisciplineTemplatesToolbarProps {
  sort: {
    selected: TemplateSortType;
    onChange: (v: TemplateSortType) => void;
  };
  actions: Actions;
}