import { MyTaskFilterType } from "@/shared/constants/options/dropdown/task/taskFilterDropdown.options";
import { MyTaskSortType } from "@/shared/constants/options/dropdown/task/taskSortDropdown.options";

export interface MyTasksToolbarProps {
  sort: MyTaskSortType;
  onSortChange: (sort: MyTaskSortType) => void;
  filter: MyTaskFilterType;
  onFilterChange: (filter: MyTaskFilterType) => void;
  onCreateTask: () => void;
  onBulkAction?: (action: string) => void;
  className?: string;
}