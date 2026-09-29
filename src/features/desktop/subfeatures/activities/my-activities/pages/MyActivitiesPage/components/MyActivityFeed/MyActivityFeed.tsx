import {
  Activity,
  EventActivity,
} from "@/features/activities/types/activity.types";
import type { ActivityLastSeen } from "@/features/activities/types/activity-last-seen.types";
import { isMyActivityUnread } from "@/features/activities/helpers/myActivity.helpers";
import TimelineDot from "@/shared/components/composition/timeline/TimelineDot";
import ActivityIconWrap from "@/features/activities/components/ActivityIconWrap";
import { RenderViewType } from "@/shared/types/controls/view.types";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { ActivityGroup } from "@/features/activities/helpers/activityGrouping.helpers";
import MyActivityGridCard from "@/features/activities/components/_cards/MyActivityGridCard";
import MyActivityListCard from "@/features/activities/components/_cards/MyActivityListCard";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import ActivityGroupHeaderLabel from "@/features/activities/components/ActivityGroupHeaderLabel";
import ActivityGroupSidebarRow from "@/features/activities/components/ActivityGroupSidebarRow";
import {
  flattenGroupsToRows,
  GroupedRow,
} from "@/shared/helpers/grouping/flattenGroupsToRows.helper";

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
  initialLoading?: boolean;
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
  initialLoading = false,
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
  const rows = flattenGroupsToRows(mappedGroups);
  const isHeaderRow = (row: GroupedRow<Activity>) => row.kind === "header";

  if (view === "grid") {
    return (
      <VirtualizedGrid<GroupedRow<Activity>>
        items={rows}
        renderCard={(row) =>
          row.kind === "item" ? (
            <MyActivityGridCard {...cardProps(row.data)} />
          ) : null
        }
        isFullWidthItem={isHeaderRow}
        renderFullWidthItem={(row) =>
          row.kind === "header" ? (
            <ActivityGroupHeaderLabel label={row.label} />
          ) : null
        }
        enableWindowScroll
        minCardWidth={280}
        gap={16}
        hasMore={hasMore}
        isLoadingMore={isLoadingMore}
        loadMore={onLoadMore}
        isEmpty={isEmpty}
        emptyComponent={emptyComponent}
        initialLoading={initialLoading}
        initialLoadingComponent={
          <SkeletonCardGrid cardMinWidth={280} gridGap={16} cardHeight="140px" />
        }
      />
    );
  }

  return (
    <VirtualizedList<GroupedRow<Activity>>
      items={rows}
      renderItem={(row) => {
        if (row.kind === "header") {
          return <ActivityGroupHeaderLabel label={row.label} />;
        }
        const activity = row.data;
        return (
          <ActivityGroupSidebarRow
            sidebarWidth={timelineDotSize}
            isLastInGroup={row.isLastInGroup}
            sidebar={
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
            }
          >
            <MyActivityListCard {...cardProps(activity)} />
          </ActivityGroupSidebarRow>
        );
      }}
      gap={8}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      onLoadMore={onLoadMore}
      isEmpty={isEmpty}
      emptyComponent={emptyComponent}
      initialLoading={initialLoading}
      initialLoadingComponent={<SkeletonCardList cardHeight="90px" gap={12} />}
    />
  );
};

export default MyActivityFeed;
