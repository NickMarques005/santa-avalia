import React from "react";
import styles from "./UserInvitationDetailsHeader.module.scss";
import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";
import { formatFullDateTime } from "@/shared/utils/date/formatDate";

interface UserInvitationDetailsHeaderProps {
  invitation: UserInvitationData;
}

const TYPE_LABELS: Record<UserInvitationData["type"], string> = {
  role_change_request: "Mudança de Cargo",
  account_validation: "Validação de Conta",
  team_join_request: "Entrada em Equipe",
  permission_request: "Permissões Adicionais",
};

const PRIORITY_LABELS: Record<UserInvitationData["priority"], string> = {
  low: "Baixa",
  medium: "Média",
  high: "Alta",
  urgent: "Urgente",
};

const STATUS_LABELS: Record<UserInvitationData["status"], string> = {
  pending: "Pendente",
  approved: "Aprovado",
  rejected: "Rejeitado",
  expired: "Expirado",
};

const UserInvitationDetailsHeader: React.FC<UserInvitationDetailsHeaderProps> = ({
  invitation,
}) => {
  const initials = invitation.requester.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const createdDate = formatFullDateTime(
    invitation.createdAt instanceof Date
      ? invitation.createdAt.toISOString()
      : invitation.createdAt
  );

  return (
    <div className={styles.card}>
      <div className={styles.requesterRow}>
        <div className={styles.avatar} aria-hidden="true">
          {invitation.requester.avatar ? (
            <img
              src={invitation.requester.avatar}
              alt={invitation.requester.name}
              className={styles.avatarImg}
            />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        <div className={styles.requesterInfo}>
          <span className={styles.requesterName}>{invitation.requester.name}</span>
          <span className={styles.requesterEmail}>{invitation.requester.email}</span>
          {invitation.requester.currentRole && (
            <span className={styles.requesterRole}>
              {invitation.requester.currentRole}
            </span>
          )}
        </div>
        <div className={styles.badges}>
          <span className={`${styles.badge} ${styles[`priority_${invitation.priority}`]}`}>
            Prioridade {PRIORITY_LABELS[invitation.priority]}
          </span>
          <span className={`${styles.badge} ${styles[`status_${invitation.status}`]}`}>
            {STATUS_LABELS[invitation.status]}
          </span>
        </div>
      </div>

      <div className={styles.titleRow}>
        <span className={styles.typeTag}>{TYPE_LABELS[invitation.type]}</span>
        <h1 className={styles.title}>{invitation.title}</h1>
        <span className={styles.date}>Solicitado em {createdDate}</span>
      </div>
    </div>
  );
};

export default UserInvitationDetailsHeader;