import { myEventFilterOptions } from "@/shared/constants/options/filter/event/MyEventFilter.options";
import UnderlineFilterGroup from "@/shared/components/filter/UnderlineFilterGroup";
import type { FilterControls } from "@/shared/types/components/filter.types";
import type { MyEventStatusFilterValue } from "@/shared/constants/controls/filter/eventTypeFilterMap";
import type { MyEventsCounts } from "@/shared/types/features/event/event.item.types";
import type { FilterOption } from "@/shared/types/components/filter.types";

interface MyEventsFiltersProps extends FilterControls<MyEventStatusFilterValue> {
  counts?: MyEventsCounts;
}

function buildOptionsWithCounts(
  counts?: MyEventsCounts,
): FilterOption<MyEventStatusFilterValue>[] {
  if (!counts) return myEventFilterOptions;

  const countMap: Record<MyEventStatusFilterValue, number> = {
    all: counts.all,
    in_progress: counts.in_progress,
    upcoming: counts.upcoming,
    completed: counts.completed,
    draft: counts.draft,
  };

  return myEventFilterOptions.map((opt) => ({
    ...opt,
    count: countMap[opt.value],
  }));
}

const MyEventsFilters = ({
  selected = "all",
  onChange,
  counts,
}: MyEventsFiltersProps) => {
  const options = buildOptionsWithCounts(counts);

  return (
    <UnderlineFilterGroup
      options={options}
      selected={selected}
      onChange={onChange}
      showCount={!!counts}
    />
  );
};

export default MyEventsFilters;