import { EventActivity } from "@/features/activities/types/activity.types";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import { ActivityGroup } from "../../helpers/activityGrouping";
import { isEventActivityUnread } from "@/features/activities/helpers/activityLastSeen.helpers";
import TimelineDot from "@/shared/components/composition/timeline/TimelineDot";
import ActivityIconWrap from "@/features/activities/components/ActivityIconWrap";
import EventActivityListCard from "../EventActivityListCard";
import EventActivityGridCard from "../EventActivityGridCard";
import { RenderViewType } from "@/shared/types/controls/view.types";
import GroupedGrid from "@/shared/components/display/grid/GroupedGrid";
import GroupedList from "@/shared/components/display/list/GroupedList";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

interface EventActivityFeedProps {
  view: RenderViewType;
  groups: ActivityGroup[];
  activityLastSeen: ActivityLastSeen | null;
  onActivityClick?: (activity: EventActivity) => void;
  onMarkAsRead: (activity: EventActivity) => void;
  onOpenResource: (activity: EventActivity) => void;
  onOpenActorProfile: (activity: EventActivity) => void;
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
  emptyComponent?: React.ReactNode;
}

const EventActivityFeed = ({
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
}: EventActivityFeedProps) => {
  const { isTabletDown, isMobileLargeDown, isMobileDown } = useResponsive();

  const timelineDotSize = isMobileLargeDown ? 28 : isTabletDown ? 32 : 36;

  const MAIN_ROW_PADDING_TOP = 10;
  const cardAvatarSize = isMobileDown ? 26 : isMobileLargeDown ? 30 : 36;
  const dotOffsetTop = MAIN_ROW_PADDING_TOP + cardAvatarSize / 2;

  const cardProps = (activity: EventActivity) => ({
    activity,
    isUnread: isEventActivityUnread(activity, activityLastSeen),
    onClick: () => onActivityClick?.(activity),
    onMarkAsRead: () => onMarkAsRead(activity),
    onOpenResource: () => onOpenResource(activity),
    onOpenActorProfile: () => onOpenActorProfile(activity),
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
          <EventActivityGridCard {...cardProps(activity)} />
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
      renderItem={(activity) => (
        <EventActivityListCard {...cardProps(activity)} />
      )}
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

export default EventActivityFeed;
