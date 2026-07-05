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
import styles from "./RequestCard.module.scss";
import { RequestCardProps } from "./types";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { getInitials } from "@/shared/utils/string/getInitials";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";

const TYPE_ICON_MAP: Record<string, IconType> = {
  role_change_request: LuUserCog,
  account_validation: LuMail,
  team_join_request: LuUsers,
  permission_request: LuShield,
};

const TYPE_LABEL_MAP: Record<string, string> = {
  role_change_request: "Mudança de Cargo",
  account_validation: "Validação de Conta",
  team_join_request: "Equipe",
  permission_request: "Permissões",
};

const PRIORITY_LABEL_MAP: Record<string, string> = {
  urgent: "Urgente",
  high: "Alta",
  medium: "Média",
  low: "Baixa",
};

const RequestCard: React.FC<RequestCardProps> = ({
  request,
  to,
  isAnsweredView = false,
  className,
}) => {
  const TypeIcon = TYPE_ICON_MAP[request.type] ?? LuMail;
  const typeLabel = TYPE_LABEL_MAP[request.type] ?? "Solicitação";
  const priorityLabel = PRIORITY_LABEL_MAP[request.priority] ?? "";
  const priorityClass = styles[request.priority] ?? "";

  const timeAgo = formatDistanceToNow(request.createdAt, {
    addSuffix: true,
    locale: ptBR,
  });

  const reviewedTimeAgo = request.reviewedAt
    ? formatDistanceToNow(request.reviewedAt, { addSuffix: true, locale: ptBR })
    : null;

  const statusBadge =
    request.status === "approved" ? (
      <span className={styles.statusBadgeApproved}>Aprovada</span>
    ) : request.status === "rejected" ? (
      <span className={styles.statusBadgeRejected}>Rejeitada</span>
    ) : request.status === "expired" ? (
      <span className={styles.statusBadgeExpired}>Expirada</span>
    ) : null;

  const statusIcon =
    request.status === "approved" ? (
      <div className={clsx(styles.statusIcon, styles.statusIconApproved)}>
        <LuCheck size={12} />
      </div>
    ) : request.status === "rejected" ? (
      <div className={clsx(styles.statusIcon, styles.statusIconRejected)}>
        <LuCircleX size={12} />
      </div>
    ) : null;

  return (
    <CardLink
      to={to}
      linkLabel={`Ver detalhes da solicitação ${request.title}`}
      className={clsx(styles.card, priorityClass, className)}
    >
      <div className={styles.content}>
        <div className={clsx(styles.avatar, priorityClass)}>
          {request.requester.avatar ? (
            <img
              src={request.requester.avatar}
              alt={request.requester.name}
              className={styles.avatarImg}
            />
          ) : (
            <span>{getInitials(request.requester.name)}</span>
          )}
        </div>

        <div className={styles.info}>
          <div className={styles.infoTop}>
            <span className={styles.requesterName}>
              {request.requester.name}
            </span>
            <span className={styles.typeBadge}>
              <TypeIcon size={11} aria-hidden />
              <span>{typeLabel}</span>
            </span>
          </div>

          <div className={styles.infoBottom}>
            <span className={styles.title}>{request.title}</span>
            <span className={styles.sep}>—</span>
            <span className={styles.message}>{request.message}</span>
          </div>
        </div>

        <div className={styles.footer}>
          {isAnsweredView ? (
            <>
              {statusIcon}
              <span className={styles.statusBadgeWrap}>{statusBadge}</span>
              {reviewedTimeAgo && (
                <span className={styles.time}>{reviewedTimeAgo}</span>
              )}
            </>
          ) : (
            <>
              <span className={clsx(styles.priorityBadge, priorityClass)}>
                {priorityLabel}
              </span>
              <span className={styles.time}>{timeAgo}</span>
            </>
          )}
        </div>
      </div>
    </CardLink>
  );
};

export default RequestCard;
