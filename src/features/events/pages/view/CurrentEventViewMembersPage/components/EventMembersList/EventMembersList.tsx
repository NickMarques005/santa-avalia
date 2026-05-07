import React from "react";
import UserProfileCard from "@/shared/components/display/card/user/UserProfileCard";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import SkeletonProfileCard from "@/shared/components/feedback/skeleton/card/SkeletonProfileCard";
import type { EventMember } from "@/shared/types/features/event/event.types";
import EventMembersFallback from "../EventMembersFallback";
import { EventMembersListProps } from "./types";
import { isIdentifierInOrganizerIds } from "@/shared/utils/permissions/eventOrganizerPermissions";

const EventMembersList: React.FC<EventMembersListProps> = ({
  members = [],
  loading = false,
  actions,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  virtualize = true,
  height = 480,
  itemHeight = 96,
  organizerIds
}) => {
  const noResultsFallback = (
    <EventMembersFallback />
  );

  const chooseEmptyFallback = () => {
    return noResultsFallback;
  };

  if (!virtualize) {
    return (
      <div>
        {loading && members.length === 0 ? (
          <SkeletonCardList items={3} />
        ) : members.length === 0 ? (
          chooseEmptyFallback()
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {members.map((member) => (
              <UserProfileCard
                isEventOrganizer={isIdentifierInOrganizerIds(organizerIds, member)}
                key={member.id}
                user={member}
                variant="list"
                onView={() => actions?.onView?.(member.id, member.username)}
                onAddToEvent={() => actions?.onAddToEvent?.(member.id)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <VirtualizedList
      items={members}
      height={height}
      itemHeight={itemHeight}
      renderItem={(member: EventMember) => (
        <UserProfileCard
          isEventOrganizer={isIdentifierInOrganizerIds(organizerIds, member)}
          key={member.id}
          user={member}
          variant="list"
          onView={() => actions?.onView?.(member.id, member.username)}
          onAddToEvent={() => actions?.onAddToEvent?.(member.id)}
        />
      )}
      onLoadMore={loadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}

      initialLoading={loading && members.length === 0}
      reloadLoading={loading && members.length > 0}

      initialLoadingComponent={
        <SkeletonCardList
          rowSpacing="8px"
          items={3}
          SkeletonComponent={
            <SkeletonProfileCard
              variant="horizontal"
              avatarSize="54px"
              cardHeight={`${itemHeight}px`}
            />
          }
        />
      }

      paginatedLoadingMode="skeleton"
      paginatedSkeletonCount={1}
      paginatedSkeletonItem={(index) => (
        <SkeletonProfileCard
          key={`skeleton-${index}`}
          variant="horizontal"
          avatarSize="54px"
          cardHeight={`${itemHeight}px`}
        />
      )}
      overscan={2}
      threshold={1}
      autoLoadLimit={2}
      loadMoreDebounceMs={1000}
      loadMoreThrottleMs={850}
      gap={12}

      isEmpty={members.length === 0}
      emptyComponent={chooseEmptyFallback()}
    />
  );
};

export default EventMembersList;
