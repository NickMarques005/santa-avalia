import { useMemo, useState } from "react";
import {
  Activity,
  ActivityEntityType,
} from "@/features/activities/types/activity.types";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import { RenderViewType } from "@/shared/types/controls/view.types";
import {
  isMyActivityUnread,
  countActivitiesByEntityType,
} from "@/features/activities/helpers/myActivity.helpers";

export type MyActivitySortOrder = "recent" | "oldest";

interface UseMyActivityControlsOptions {
  initialEntityFilter?: ActivityEntityType | "all";
  activityLastSeen: ActivityLastSeen | null;
}

export function useMyActivityControls(
  activities: Activity[],
  debouncedSearch: string,
  {
    initialEntityFilter = "all",
    activityLastSeen,
  }: UseMyActivityControlsOptions,
) {
  const [entityFilter, setEntityFilter] = useState<ActivityEntityType | "all">(
    initialEntityFilter,
  );
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<MyActivitySortOrder>("recent");
  const [view, setView] = useState<RenderViewType>("list");

  const searched = useMemo(() => {
    if (!debouncedSearch) return activities;
    const q = debouncedSearch.toLowerCase();
    return activities.filter((a) => a.message.toLowerCase().includes(q));
  }, [activities, debouncedSearch]);

  const entityCounts = useMemo(
    () => countActivitiesByEntityType(searched),
    [searched],
  );
  const total = searched.length;

  const unreadCount = useMemo(
    () =>
      searched.filter((a) => isMyActivityUnread(a, activityLastSeen)).length,
    [searched, activityLastSeen],
  );

  const filteredActivities = useMemo(() => {
    let result = searched;

    if (entityFilter !== "all") {
      result = result.filter(
        (a) => (a.entity?.type ?? "default") === entityFilter,
      );
    }

    if (showUnreadOnly) {
      result = result.filter((a) => isMyActivityUnread(a, activityLastSeen));
    }

    return [...result].sort((a, b) => {
      const ta = new Date(a.createdAt).getTime();
      const tb = new Date(b.createdAt).getTime();
      return sortOrder === "recent" ? tb - ta : ta - tb;
    });
  }, [searched, entityFilter, showUnreadOnly, sortOrder, activityLastSeen]);

  const unreadInFilterCount = useMemo(
    () =>
      filteredActivities.filter((a) => isMyActivityUnread(a, activityLastSeen))
        .length,
    [filteredActivities, activityLastSeen],
  );

  return {
    entityFilter,
    setEntityFilter,
    showUnreadOnly,
    setShowUnreadOnly,
    sortOrder,
    setSortOrder,
    entityCounts,
    total,
    unreadCount,
    unreadInFilterCount,
    filteredActivities,
    view,
    setView,
  };
}
