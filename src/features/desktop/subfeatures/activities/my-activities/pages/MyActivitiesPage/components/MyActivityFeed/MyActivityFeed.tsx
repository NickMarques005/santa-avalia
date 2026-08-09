import {
  Activity,
  EventActivity,
} from "@/features/activities/types/activity.types";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import { isMyActivityUnread } from "@/features/activities/helpers/myActivity.helpers";
import TimelineDot from "@/shared/components/composition/timeline/TimelineDot";
import ActivityIconWrap from "@/features/activities/components/ActivityIconWrap";
import { RenderViewType } from "@/shared/types/controls/view.types";
import GroupedGrid from "@/shared/components/display/grid/GroupedGrid";
import GroupedList from "@/shared/components/display/list/GroupedList";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { ActivityGroup } from "@/features/activities/helpers/activityGrouping.helpers";
import MyActivityGridCard from "@/features/activities/components/_cards/MyActivityGridCard";
import MyActivityListCard from "@/features/activities/components/_cards/MyActivityListCard";

interface MyActivityFeedProps {
  view: RenderViewType;
  groups: ActivityGroup<Activity>[];
  activityLastSeen: ActivityLastSeen | null;
  onActivityClick?: (activity: Activity) => void;
  onMarkAsRead: (activity: Activity) => void;
  onOpenResource: (activity: Activity) => void;
  onOpenActorProfile: (activity: EventActivity) => void;
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
  emptyComponent?: React.ReactNode;
}

const MyActivityFeed = ({
  view,
  groups,
  activityLastSeen,
  onActivityClick,
  onMarkAsRead,
  onOpenResource,
  onOpenActorProfile,
  hasMore,
  isLoadingMore,
  onLoadMore,
  emptyComponent,
}: MyActivityFeedProps) => {
  const { isTabletDown, isMobileLargeDown, isMobileDown } = useResponsive();
  const timelineDotSize = isMobileLargeDown ? 28 : isTabletDown ? 32 : 36;
  const MAIN_ROW_PADDING_TOP = 10;
  const cardAvatarSize = isMobileDown ? 26 : isMobileLargeDown ? 30 : 36;
  const dotOffsetTop = MAIN_ROW_PADDING_TOP + cardAvatarSize / 2;

  const cardProps = (activity: Activity) => ({
    activity,
    isUnread: isMyActivityUnread(activity, activityLastSeen),
    canOpenResource:
      activity.activityType === "event" || activity.activityType === "user",
    onClick: () => onActivityClick?.(activity),
    onMarkAsRead: () => onMarkAsRead(activity),
    onOpenResource: () => onOpenResource(activity),
    onOpenActorProfile: () => {
      if (activity.activityType === "event") onOpenActorProfile(activity);
    },
  });

  const mappedGroups = groups.map((g) => ({
    key: g.key,
    label: g.label,
    items: g.activities,
  }));
  const isEmpty = groups.every((g) => g.activities.length === 0);

  if (view === "grid") {
    return (
      <GroupedGrid
        groups={mappedGroups}
        renderCard={(activity) => (
          <MyActivityGridCard {...cardProps(activity)} />
        )}
        minCardWidth={280}
        gap={16}
        hasMore={hasMore}
        isLoadingMore={isLoadingMore}
        onLoadMore={onLoadMore}
        isEmpty={isEmpty}
        emptyComponent={emptyComponent}
      />
    );
  }

  return (
    <GroupedList
      groups={mappedGroups}
      renderItem={(activity) => <MyActivityListCard {...cardProps(activity)} />}
      leftSidebarRenderer={(activity) => (
        <TimelineDot
          tone={activity.severity ?? "neutral"}
          size={timelineDotSize}
          align="start"
          offsetTop={dotOffsetTop}
        >
          <ActivityIconWrap
            type={activity.entity?.type ?? "default"}
            size={timelineDotSize}
          />
        </TimelineDot>
      )}
      leftSidebarWidth={timelineDotSize}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      onLoadMore={onLoadMore}
      isEmpty={isEmpty}
      emptyComponent={emptyComponent}
    />
  );
};

export default MyActivityFeed;
