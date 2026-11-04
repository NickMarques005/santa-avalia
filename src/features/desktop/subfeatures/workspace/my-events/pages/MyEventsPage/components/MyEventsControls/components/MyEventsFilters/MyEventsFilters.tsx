import UnderlineFilterGroup from "@/shared/components/filter/UnderlineFilterGroup";
import type {
  FilterControls,
  FilterOption,
} from "@/shared/types/components/filter.types";
import type { MyEventStatusFilterValue } from "@/shared/constants/controls/filter/eventTypeFilterMap";
import type { MyEventLifecycleCounts, MyEventsCounts } from "@/features/events/types/event.item.types";
import type {
  PublicationStatusFilter,
} from "@/features/events/types/event-controls.types";
import { myEventFilterOptions } from "@/features/desktop/subfeatures/workspace/my-events/constants/MyEventFilter.options";
import { myEventLifecycleFilterOptions } from "@/features/desktop/subfeatures/workspace/my-events/constants/MyEventLifecyleFilter.options";

interface MyEventsFiltersProps {
  isCalendarView: boolean;
  statusControls: FilterControls<MyEventStatusFilterValue>;
  lifecycleControls: FilterControls<PublicationStatusFilter>;
  counts?: MyEventsCounts;
  lifecycleCounts?: MyEventLifecycleCounts;
}

function buildStatusOptionsWithCounts(
  counts?: MyEventsCounts,
): FilterOption<MyEventStatusFilterValue>[] {
  if (!counts) return myEventFilterOptions;

  const countMap: Record<MyEventStatusFilterValue, number> = {
    all: counts.all,
    in_progress: counts.in_progress,
    upcoming: counts.upcoming,
    closed: counts.closed,
    completed: counts.completed,
    cancelled: counts.cancelled,
    draft: counts.draft,
  };

  return myEventFilterOptions.map((opt) => ({
    ...opt,
    count: countMap[opt.value],
  }));
}

function buildLifecycleOptionsWithCounts(
  counts?: MyEventLifecycleCounts,
): FilterOption<PublicationStatusFilter>[] {
  if (!counts) return myEventLifecycleFilterOptions;

  const countMap: Record<PublicationStatusFilter, number> = {
    all: counts.all,
    published: counts.published,
    draft: counts.draft,
  };

  return myEventLifecycleFilterOptions.map((opt) => ({
    ...opt,
    count: countMap[opt.value],
  }));
}

const MyEventsFilters = ({
  isCalendarView,
  statusControls,
  lifecycleControls,
  counts,
  lifecycleCounts,
}: MyEventsFiltersProps) => {
  if (isCalendarView) {
    const options = buildLifecycleOptionsWithCounts(lifecycleCounts);

    return (
      <UnderlineFilterGroup
        options={options}
        selected={lifecycleControls.selected ?? "all"}
        onChange={lifecycleControls.onChange}
        showCount={!!lifecycleCounts}
      />
    );
  }

  const options = buildStatusOptionsWithCounts(counts);

  return (
    <UnderlineFilterGroup
      options={options}
      selected={statusControls.selected ?? "all"}
      onChange={statusControls.onChange}
      showCount={!!counts}
    />
  );
};

export default MyEventsFilters;
