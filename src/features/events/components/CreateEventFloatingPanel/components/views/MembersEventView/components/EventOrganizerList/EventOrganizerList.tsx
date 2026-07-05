import React from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import styles from "./EventOrganizerList.module.scss";
import type { AppUser } from "@/shared/types/user/user.types";
import { EventOrganizerListProps } from "./types";
import { useUser } from "@/app/contexts/global/user/UserContext";
import MemberCardForEventCreation from "@/shared/components/display/card/user/MemberCardForEventCreation";

const EventOrganizerList: React.FC<EventOrganizerListProps> = ({
  organizers,
  onRemove,
  onUnassignAsOrganizer,
  isLoading,
  loadMore,
  hasMore,
  isLoadingMore,
}) => {
  const { user: currentUser } = useUser();
  const currentUserId = currentUser?.id ?? undefined;
  const ownerCount = organizers?.length ?? 0;

  return (
    <BaseList
      items={organizers}
      renderItem={(user: AppUser) => (
        <MemberCardForEventCreation
          key={user.id}
          user={user}
          removable={!!onRemove}
          onRemove={onRemove}
          onUnassignAsOrganizer={onUnassignAsOrganizer}
          isOrganizer={true}
          currentUserId={currentUserId}
          organizerCount={ownerCount}
          allowAssign={false}
          allowUnassign={!!onUnassignAsOrganizer && ownerCount > 1}
        />
      )}
      initialLoading={!!isLoading && organizers.length === 0}
      paginatedLoadingComponent={undefined}
      loadMore={loadMore}
      hasMore={!!hasMore}
      isLoadingMore={!!isLoadingMore}
      containerClassName={styles.listWrapper}
      listClassName={styles.customList}
      emptyComponent={<div>Nenhum dono do evento</div>}
    />
  );
};

export default React.memo(EventOrganizerList);
