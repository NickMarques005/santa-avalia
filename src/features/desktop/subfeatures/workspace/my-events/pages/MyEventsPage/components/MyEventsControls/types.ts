import type { MyEventStatusFilterValue } from "@/shared/constants/controls/filter/eventTypeFilterMap";
import type { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";
import type { GlobalPeriodFilterValue } from "@/shared/constants/controls/filter/filterMap";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import type {
  FilterControls,
  SearchInputControls,
  SorterControls,
  ViewToggleControls,
} from "@/shared/types/controls/control.types";
import type { MyEventLifecycleCounts, MyEventsCounts } from "@/features/events/types/event.item.types";
import type {
  PublicationStatusFilter,
} from "@/features/events/types/event-controls.types";

export interface MyEventsControlsProps {
  filterControls: FilterControls<MyEventStatusFilterValue>;
  lifecycleFilterControls: FilterControls<PublicationStatusFilter>;
  archiveFilterControls: FilterControls<"active" | "archived">;
  sorterControls: SorterControls<GlobalSorterValue>;
  viewToggleControls: ViewToggleControls<RenderViewType>;
  searchControls: SearchInputControls;
  updatedFilterControls: FilterControls<GlobalPeriodFilterValue>;
  counts?: MyEventsCounts;
  lifecycleCounts?: MyEventLifecycleCounts;
}