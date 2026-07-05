import React from "react";
import styles from "./RequestDetailsHeader.module.scss";
import { formatFullDateTime } from "@/shared/utils/date/formatDate";
import {
  LuMail,
  LuUserCog,
  LuCalendarDays,
  LuClipboardList,
  LuClock,
  LuCheck,
  LuX,
} from "react-icons/lu";
import { IconType } from "react-icons";
import clsx from "clsx";
import { RequestData } from "@/shared/types/features/request/request.types";

interface RequestDetailsHeaderProps {
  request: RequestData;
}

const TYPE_ICON_MAP: Record<RequestData["type"], IconType> = {
  account_validation: LuMail,
  account_reactivation: LuMail,
  role_change: LuUserCog,
  event_access: LuCalendarDays,
  project_evaluation: LuClipboardList,
};

const TYPE_LABELS: Record<RequestData["type"], string> = {
  account_validation: "Validação de Conta",
  account_reactivation: "Reativação de Conta",
  role_change: "Mudança de Cargo",
  event_access: "Acesso a Evento",
  project_evaluation: "Avaliação de Projeto",
};

const PRIORITY_LABELS: Record<RequestData["priority"], string> = {
  low: "Baixa",
  medium: "Média",
  high: "Alta",
  urgent: "Urgente",
};

const STATUS_LABELS: Record<RequestData["status"], string> = {
  pending: "Pendente",
  approved: "Aprovado",
  rejected: "Rejeitado"
};

const STATUS_ICON_MAP: Record<RequestData["status"], IconType> = {
  pending: LuClock,
  approved: LuCheck,
  rejected: LuX
};

const RequestDetailsHeader: React.FC<RequestDetailsHeaderProps> = ({
  request,
}) => {
  const initials = request.requester.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const createdDate = formatFullDateTime(
    request.createdAt instanceof Date
      ? request.createdAt.toISOString()
      : request.createdAt,
  );

  const TypeIcon = TYPE_ICON_MAP[request.type];
  const StatusIcon = STATUS_ICON_MAP[request.status];

  return (
    <div className={styles.card}>
      <div className={styles.titleRow}>
        <span
          className={clsx(styles.typeBadge, styles[`type_${request.type}`])}
        >
          <TypeIcon size={11} aria-hidden />
          {TYPE_LABELS[request.type]}
        </span>
        <h1 className={styles.title}>{request.title}</h1>
        <span className={styles.date}>Solicitado em {createdDate}</span>
      </div>

      <div className={styles.requesterRow}>
        <div className={styles.requesterAvatarContainer}>
          <div className={styles.avatar} aria-hidden="true">
            {request.requester.avatar ? (
              <img
                src={request.requester.avatar}
                alt={request.requester.name}
                className={styles.avatarImg}
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>
          <div className={styles.requesterInfo}>
            <span className={styles.requesterName}>
              {request.requester.name}
            </span>
            <span className={styles.requesterEmail}>
              {request.requester.email}
            </span>
            {request.requester.currentRole && (
              <span className={styles.requesterRole}>
                {request.requester.currentRole}
              </span>
            )}
          </div>
        </div>

        <div className={styles.badges}>
          <span
            className={clsx(
              styles.badge,
              styles[`priority_${request.priority}`],
            )}
          >
            Prioridade {PRIORITY_LABELS[request.priority]}
          </span>
          <span
            className={clsx(
              styles.badge,
              styles[`status_${request.status}`],
            )}
          >
            <StatusIcon size={13} aria-hidden />
            {STATUS_LABELS[request.status]}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RequestDetailsHeader;
