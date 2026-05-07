import React from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./ManageUserInvitationsPage.module.scss";
import ManageUserInvitationsHeader from "./components/ManageUserInvitationsHeader/ManageUserInvitationsHeader";
import UserInvitationControls from "./components/UserInvitationControls/UserInvitationControls";
import UserInvitationList from "./components/UserInvitationList/UserInvitationList";
import { useInvitationBehavior } from "./hooks/useUserInvitationBehavior";
import { useInvitationActions } from "../../hooks/useInvitationActions";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";
import { LuCheck } from "react-icons/lu";
import RejectInvitationFloatingPanel from "@/features/invitation/components/RejectInvitationFloatingPanel";

const ManageUserInvitationsPage: React.FC = () => {
  const {
    invitations,
    stats,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    filterBy,
    setFilterBy,
    isLoading,
    pagination,
  } = useInvitationBehavior();

  const { handleApprove, handleReject, isApproving, isRejecting } =
    useInvitationActions();

  const approvePanel = useOverlayPanelToggle<UserInvitationData>();
  const rejectPanel = useOverlayPanelToggle<UserInvitationData>();

  const isFilterActive = searchQuery.length > 0 || filterBy !== "all";

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.invitationsContainer}>
          <ManageUserInvitationsHeader
            totalInvitations={stats.total}
            pendingInvitations={stats.pending}
            urgentInvitations={stats.urgent}
          />

          <div className={styles.contentBox}>
            <UserInvitationControls
              sortBy={sortBy}
              onSortChange={setSortBy}
              filterBy={filterBy}
              onFilterChange={setFilterBy}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            <UserInvitationList
              invitations={invitations}
              isLoading={isLoading}
              isFilterActive={isFilterActive}
              onApprove={(id) => {
                const invitation = invitations.find((inv) => inv.id === id);
                if (invitation) approvePanel.open(invitation);
              }}
              onReject={(id) => {
                const invitation = invitations.find((inv) => inv.id === id);
                if (invitation) rejectPanel.open(invitation);
              }}
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={pagination.onPageChange}
            />
          </div>
        </div>
      </div>

      <ConfirmationFloatingPanel
        isOpen={approvePanel.isOpen}
        onClose={approvePanel.close}
        onConfirm={() => handleApprove(approvePanel.payload!.id)}
        isLoading={isApproving}
        title="Aprovar convite"
        description={
          approvePanel.payload ? (
            <>
              Tem certeza que deseja aprovar o convite de{" "}
              <strong>{approvePanel.payload.requester.name}</strong>?
            </>
          ) : (
            "Tem certeza que deseja aprovar este convite?"
          )
        }
        confirmText="Aprovar"
        cancelText="Cancelar"
        danger={false}
        icon={LuCheck}
      />

      <RejectInvitationFloatingPanel
        isOpen={rejectPanel.isOpen}
        onClose={rejectPanel.close}
        onConfirm={(reason) => handleReject(rejectPanel.payload!.id, reason)}
        isLoading={isRejecting}
        invitationTitle={rejectPanel.payload?.title}
      />
    </section>
  );
};

export default ManageUserInvitationsPage;