import React from "react";
import type { EventMember } from "@/shared/types/features/event/event.types";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import styles from "./EventMembersGrid.module.scss";
import UserProfileCard from "@/shared/components/display/card/user/UserProfileCard";
import { EventMembersGridProps } from "./types";
import EventMembersFallback from "../EventMembersFallback";
import { isIdentifierInOrganizerIds } from "@/shared/utils/permissions/eventOrganizerPermissions";

const EventMembersGrid: React.FC<EventMembersGridProps> = ({
  members = [],
  loading = false,
  virtualize = false,
  columnWidth = 220,
  onViewMember,
  organizerIds
}) => {
  const isEmpty = !members || members.length === 0;

  const emptyNode = (
    <EventMembersFallback />
  );

  if (!virtualize) {
    if (loading && members.length === 0) {
      return (
        <div className={styles.gridWrapper}>
          <SkeletonCardGrid items={3} cardHeight={"220px"} />
        </div>
      );
    }

    if (isEmpty) {
      return <div className={styles.gridWrapper}>{emptyNode}</div>;
    }

    return (
      <div
        className={styles.gridCustom}
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(auto-fill, minmax(${columnWidth}px, 1fr))`,
          gap: 16,
        }}
      >
        {members.map((member) => (
          <UserProfileCard
            isEventOrganizer={isIdentifierInOrganizerIds(organizerIds, member)}
            key={member.id}
            user={member}
            variant="grid"
            onView={() => onViewMember?.(member.id)}
          />
        ))}
      </div>
    );
  }

  return (
    <VirtualizedGrid
      items={members}
      renderCard={(member: EventMember) => (
        <UserProfileCard
          isEventOrganizer={isIdentifierInOrganizerIds(organizerIds, member)}
          key={member.id}
          user={member}
          variant="grid"
          onView={() => onViewMember?.(member.id)}
        />
      )}
      minCardWidth={columnWidth}
      rowHeight={386}
      gap={16}
      overscan={2}
      loadMore={undefined}
      hasMore={false}
      isLoadingMore={false}
      initialLoading={loading && members.length === 0}
      initialLoadingComponent={
        <SkeletonCardGrid cardMinWidth={columnWidth} cardHeight={"260px"} items={6} />
      }
      paginatedLoadingMode="skeleton"
      className={styles.gridWrapper}
      isEmpty={isEmpty}
      emptyComponent={emptyNode}
      containerStyle={{ width: "100%" }}
    />
  );
};

export default EventMembersGrid;