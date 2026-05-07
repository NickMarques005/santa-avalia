import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./UserInvitationDetailsPage.module.scss";
import { CompleteAdminManageUserPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import AppRouteBreadcrumb from "@/shared/components/navigation/breadcrumb/AppRouteBreadcrumb";
import { LuArrowLeft } from "react-icons/lu";
import InvalidInvitationFallback from "./components/InvalidInvitationFallback/InvalidInvitationFallback";
import UserInvitationDetailsSkeleton from "./components/UserInvitationDetailsSkeleton/UserInvitationDetailsSkeleton";
import UserInvitationDetailsHeader from "./components/UserInvitationDetailsHeader/UserInvitationDetailsHeader";
import UserInvitationDetailsBody from "./components/UserInvitationDetailsBody/UserInvitationDetailsBody";
import UserInvitationDetailsActions from "./components/UserInvitationDetailsActions/UserInvitationDetailsActions";
import { useInvitationDetails } from "./hooks/useInvitationDetails";
import { useInvitationActions } from "../../hooks/useInvitationActions";

const UserInvitationDetailsPage: React.FC = () => {
  const { invitationId } = useParams<{ invitationId: string }>();
  const navigate = useNavigate();

  const { handleApprove, handleReject } = useInvitationActions();
  const { invitation, isLoading, isNotFound } = useInvitationDetails(
    invitationId ?? "",
  );

  const handleGoBack = () => {
    navigate(CompleteAdminManageUserPaths.INVITATIONS);
  };

  const isInvalidId = !invitationId || invitationId.trim() === "";

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.detailsContainer}>
          <div className={styles.topBar}>
            <IconToggleButton
              icon={LuArrowLeft}
              iconSize={20}
              ariaLabel="Voltar para convites"
              onClick={handleGoBack}
              variant="ghost"
              scheme="neutral"
              size="md"
            />
            <AppRouteBreadcrumb
              variant="admin"
              size="sm"
              labelMap={{
                [invitationId ?? ""]: isLoading
                  ? "Carregando..."
                  : (invitation?.title ?? "Detalhes"),
              }}
            />
          </div>

          {isInvalidId || isNotFound ? (
            <InvalidInvitationFallback />
          ) : isLoading ? (
            <UserInvitationDetailsSkeleton />
          ) : invitation ? (
            <div className={styles.contentGrid}>
              <div className={styles.mainColumn}>
                <UserInvitationDetailsHeader invitation={invitation} />
                <UserInvitationDetailsBody invitation={invitation} />
              </div>
              <aside className={styles.sideColumn}>
                <UserInvitationDetailsActions
                  invitation={invitation}
                  onApprove={handleApprove}
                  onReject={handleReject}
                />
              </aside>
            </div>
          ) : (
            <InvalidInvitationFallback />
          )}
        </div>
      </div>
    </section>
  );
};

export default UserInvitationDetailsPage;