import { MyEventStatusFilterValue } from "@/shared/constants/controls/filter/eventTypeFilterMap";
import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import { FilterControls, SorterControls, ViewToggleControls } from "@/shared/types/controls/control.types";

export interface MyEventsControlsProps {
  filterControls: FilterControls<MyEventStatusFilterValue>;
  sorterControls: SorterControls<GlobalSorterValue>;
  viewToggleControls: ViewToggleControls;
}