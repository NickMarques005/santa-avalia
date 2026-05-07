import React from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import NoUserInvitationFoundFallback from "../../../../components/NoUserInvitationFoundFallback/NoUserInvitationFoundFallback";
import { UserInvitationListProps } from "./types";
import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";
import UserInvitationCard from "@/shared/components/display/card/invitation/UserInvitationCard";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const UserInvitationList: React.FC<UserInvitationListProps> = ({
  invitations,
  isLoading = false,
  isFilterActive = false,
  onApprove,
  onReject,
  className,
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const { isTabletDown } = useResponsive();

  const renderInvitationCard = (invitation: UserInvitationData) => (
    <UserInvitationCard
      invitation={invitation}
      onApprove={onApprove}
      onReject={onReject}
    />
  );

  return (
    <BaseList
      items={invitations}
      renderItem={renderInvitationCard}
      initialLoading={isLoading}
      emptyComponent={
        <NoUserInvitationFoundFallback isFilterActive={isFilterActive} />
      }
      skeletonCardHeight={isTabletDown ? "148px" : "105px"}
      isEmpty={invitations.length === 0}
      gap={8}
      containerClassName={className}
      usePagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
      paginationVariant="admin"
    />
  );
};

export default UserInvitationList;