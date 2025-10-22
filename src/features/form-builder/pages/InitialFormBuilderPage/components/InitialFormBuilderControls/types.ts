import { FilterOption } from "@/shared/types/components/filter.types";

export interface FormBuilderControlsProps {
  filterOptions: FilterOption[];
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  className?: string;
  onCreateForm: () => void;
}