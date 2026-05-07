import React from "react";
import styles from "./UserInvitationDetailsBody.module.scss";
import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";
import { formatMessageTime } from "@/shared/utils/date/formatDate";

interface UserInvitationDetailsBodyProps {
  invitation: UserInvitationData;
}

const UserInvitationDetailsBody: React.FC<UserInvitationDetailsBodyProps> = ({
  invitation,
}) => {
  const hasContextualData =
    invitation.requestedRole ||
    invitation.requestedTeam ||
    (invitation.requestedPermissions && invitation.requestedPermissions.length > 0);

  return (
    <div className={styles.body}>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Mensagem do solicitante</h2>
        <p className={styles.message}>{invitation.message}</p>
      </section>

      {hasContextualData && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Detalhes da solicitação</h2>
          <div className={styles.detailsGrid}>
            {invitation.requestedRole && (
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Cargo solicitado</span>
                <span className={styles.detailValue}>{invitation.requestedRole}</span>
              </div>
            )}
            {invitation.requestedTeam && (
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Equipe solicitada</span>
                <span className={styles.detailValue}>{invitation.requestedTeam}</span>
              </div>
            )}
            {invitation.requestedPermissions && invitation.requestedPermissions.length > 0 && (
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Permissões solicitadas</span>
                <div className={styles.permissionsList}>
                  {invitation.requestedPermissions.map((perm) => (
                    <span key={perm} className={styles.permissionTag}>
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {invitation.rejectionReason && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Justificativa de Rejeição</h2>
          <p className={styles.message}>{invitation.rejectionReason}</p>
        </section>
      )}

      {invitation.reviewedBy && invitation.reviewedAt && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Histórico de revisão</h2>
          <div className={styles.reviewInfo}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Revisado por</span>
              <span className={styles.detailValue}>{invitation.reviewedBy.name}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Data da revisão</span>
              <span className={styles.detailValue}>
                {formatMessageTime(invitation.reviewedAt)}
              </span>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default UserInvitationDetailsBody;