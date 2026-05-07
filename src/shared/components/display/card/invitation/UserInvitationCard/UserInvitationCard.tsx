import React from "react";
import clsx from "clsx";
import { IconType } from "react-icons";
import {
  LuUserCog,
  LuMail,
  LuUsers,
  LuShield,
  LuCheck,
  LuCircleX,
} from "react-icons/lu";
import { MdEmail } from "react-icons/md";
import styles from "./UserInvitationCard.module.scss";
import { UserInvitationCardProps } from "./types";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import MuiMenuDropdown from "@/shared/mui/components/menu/MuiMenuDropdown";
import { MuiMenuOption } from "@/shared/mui/components/menu/MuiMenuDropdown/types";
import { buildInvitationDetailPath } from "@/shared/constants/paths/app/admin/adminPaths";
import CardLink, { cardLinkInteractive } from "@/shared/components/controls/toggle/link/CardLink";

const TYPE_ICON_MAP: Record<string, IconType> = {
  role_change_request: LuUserCog,
  account_validation: LuMail,
  team_join_request: LuUsers,
  permission_request: LuShield,
};

const TYPE_LABEL_MAP: Record<string, string> = {
  role_change_request: "Mudança de Cargo",
  account_validation: "Validação de Conta",
  team_join_request: "Solicitação de Equipe",
  permission_request: "Permissões",
};

const PRIORITY_LABEL_MAP: Record<string, string> = {
  urgent: "Urgente",
  high: "Alta",
  medium: "Média",
  low: "Baixa",
};

const UserInvitationCard: React.FC<UserInvitationCardProps> = ({
  invitation,
  onApprove,
  onReject,
  className,
}) => {
  const TypeIcon = TYPE_ICON_MAP[invitation.type] ?? LuMail;
  const typeLabel = TYPE_LABEL_MAP[invitation.type] ?? "Convite";
  const priorityLabel = PRIORITY_LABEL_MAP[invitation.priority] ?? "";
  const priorityClass = invitation.priority ? styles[invitation.priority] : "";

  const timeAgo = formatDistanceToNow(invitation.createdAt, {
    addSuffix: true,
    locale: ptBR,
  });

  const dropdownOptions: MuiMenuOption[] = [
    {
      label: "Aprovar",
      icon: LuCheck,
      onClick: () => onApprove(invitation.id),
    },
    {
      label: "Rejeitar",
      icon: LuCircleX,
      variant: "danger",
      onClick: () => onReject(invitation.id),
    },
  ];

  return (
    <CardLink
      to={buildInvitationDetailPath(invitation.id)}
      linkLabel={`Ver convite: ${invitation.title} de ${invitation.requester.name}`}
      className={clsx(styles.invitationCard, priorityClass, className)}
    >
      <div className={styles.cardContent}>
        <div className={styles.imageContainer}>
          {invitation.requester.avatar ? (
            <img
              src={invitation.requester.avatar}
              alt={invitation.requester.name}
              className={styles.avatar}
            />
          ) : (
            <div className={styles.iconFallback}>
              <MdEmail
                color={"#3b82f6"}
                size={24}
                className={styles.fallbackIcon}
              />
            </div>
          )}
        </div>

        <div className={styles.infoContainer}>
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <h3 className={styles.title}>{invitation.title}</h3>
              <div className={styles.requesterInfo}>
                <span className={styles.requesterName}>
                  {invitation.requester.name}
                </span>
                <span className={styles.separator}>•</span>
                <span className={styles.timeAgo}>{timeAgo}</span>
              </div>
            </div>

            <div className={styles.badges}>
              <span className={clsx(styles.badge, styles.typeBadge)}>
                <TypeIcon size={11} color="currentColor" />
                <span>{typeLabel}</span>
              </span>
              <span
                className={clsx(
                  styles.badge,
                  styles.priorityBadge,
                  priorityClass,
                )}
              >
                {priorityLabel}
              </span>
            </div>
          </div>

          <p className={styles.message}>{invitation.message}</p>
        </div>

        <div className={clsx(styles.actionsContainer, cardLinkInteractive)}>
          <MuiMenuDropdown options={dropdownOptions} />
        </div>
      </div>

      <div className={clsx(styles.priorityIndicator, priorityClass)} />
    </CardLink>
  );
};

export default UserInvitationCard;